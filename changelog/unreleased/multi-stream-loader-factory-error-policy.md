type: fix

`XmlMultiStreamLoader<T>` now routes an exception thrown by the stream factory through `ErrorPolicy`, so a skip or dead-letter policy keeps loading past a destination that cannot be opened instead of aborting the run.
