type: fix

`XmlMultiStreamLoader<T>` no longer turns a record that fails part-way into a complete, well-formed document: the destination keeps the partial output with its elements unclosed, so it no longer reads back as a valid record with members missing.
