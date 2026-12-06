using System;
using System.IO;
using System.Threading;
using System.Threading.Tasks;
using Xunit;

namespace Wolfgang.Etl.Xml.Tests.Unit;

public sealed class DeferredFileStreamTests
{
    [Fact]
    public async Task WriteAsync_when_disposed_before_first_write_throws_ObjectDisposedException_and_creates_no_file()
    {
        var path = Path.Combine(Path.GetTempPath(), $"deferred-{Guid.NewGuid():N}.xml");
        var sut = DeferredFileStream.ForWrite(path);
        sut.Dispose();

        await Assert.ThrowsAsync<ObjectDisposedException>
        (
            () => sut.WriteAsync(new byte[] { 1 }, 0, 1)
        );

        Assert.False(File.Exists(path));
    }



    [Fact]
    public async Task FlushAsync_after_a_write_pushes_the_buffered_bytes_to_the_file()
    {
        var path = Path.Combine(Path.GetTempPath(), $"deferred-{Guid.NewGuid():N}.xml");
        try
        {
            using var sut = DeferredFileStream.ForWrite(path);

            // 3 bytes stay in the inner FileStream's 4 KB buffer until something flushes it.
            await sut.WriteAsync(new byte[] { 1, 2, 3 }, 0, 3, CancellationToken.None);
            await sut.FlushAsync(CancellationToken.None);

            Assert.Equal(3, new FileInfo(path).Length);
        }
        finally
        {
            File.Delete(path);
        }
    }



#if NET5_0_OR_GREATER
    [Fact]
    public async Task ReadAsync_memory_overload_reads_the_file_contents()
    {
        var path = Path.Combine(Path.GetTempPath(), $"deferred-{Guid.NewGuid():N}.xml");
        try
        {
            await File.WriteAllBytesAsync(path, new byte[] { 7, 8, 9 });
            await using var sut = DeferredFileStream.ForRead(path);
            var buffer = new byte[8];

            var read = await sut.ReadAsync(buffer.AsMemory(), CancellationToken.None);

            Assert.Equal
            (
                new byte[] { 7, 8, 9 },
                buffer.AsSpan(0, read).ToArray()
            );
        }
        finally
        {
            File.Delete(path);
        }
    }



    [Fact]
    public async Task WriteAsync_memory_overload_writes_to_the_file()
    {
        var path = Path.Combine(Path.GetTempPath(), $"deferred-{Guid.NewGuid():N}.xml");
        try
        {
            await using (var sut = DeferredFileStream.ForWrite(path))
            {
                await sut.WriteAsync(new ReadOnlyMemory<byte>(new byte[] { 4, 5 }), CancellationToken.None);
            }

            Assert.Equal
            (
                new byte[] { 4, 5 },
                await File.ReadAllBytesAsync(path)
            );
        }
        finally
        {
            File.Delete(path);
        }
    }



    [Fact]
    public async Task WriteAsync_memory_overload_when_disposed_throws_ObjectDisposedException_and_creates_no_file()
    {
        var path = Path.Combine(Path.GetTempPath(), $"deferred-{Guid.NewGuid():N}.xml");
        var sut = DeferredFileStream.ForWrite(path);
        await sut.DisposeAsync();

        await Assert.ThrowsAsync<ObjectDisposedException>
        (
            async () => await sut.WriteAsync(new ReadOnlyMemory<byte>(new byte[] { 1 }), CancellationToken.None)
        );

        Assert.False(File.Exists(path));
    }



    [Fact]
    public async Task DisposeAsync_after_a_write_flushes_and_releases_the_file()
    {
        var path = Path.Combine(Path.GetTempPath(), $"deferred-{Guid.NewGuid():N}.xml");
        try
        {
            var sut = DeferredFileStream.ForWrite(path);

            // 3 bytes stay in the inner FileStream's 4 KB buffer until it is flushed or closed.
            await sut.WriteAsync(new byte[] { 1, 2, 3 }, 0, 3, CancellationToken.None);
            await sut.DisposeAsync();

            Assert.False(sut.CanWrite);

            // FileShare.None on the inner stream: this open fails unless DisposeAsync closed it.
            await using var reopened = new FileStream(path, FileMode.Open, FileAccess.ReadWrite, FileShare.None);
            Assert.Equal(3, reopened.Length);
        }
        finally
        {
            File.Delete(path);
        }
    }



    [Fact]
    public async Task DisposeAsync_before_first_use_creates_no_file_and_marks_the_stream_disposed()
    {
        var path = Path.Combine(Path.GetTempPath(), $"deferred-{Guid.NewGuid():N}.xml");
        var sut = DeferredFileStream.ForWrite(path);

        await sut.DisposeAsync();

        Assert.False(sut.CanWrite);
        Assert.False(File.Exists(path));
    }
#endif
}
