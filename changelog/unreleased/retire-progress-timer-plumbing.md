type: internal

Remove the test-only progress-timer injection constructors and `CreateProgressTimer` overrides from the four XML stages; progress timing now uses the inherited base-class timer, with no change in behaviour.
