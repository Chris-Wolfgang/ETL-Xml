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
}
