const responseBatch = {
  name: "batchDistinctSources 256",
  iterations: 256,
  readerRunsPerStep: 1,
  build(count) {
    const inputs = Array.from({ length: 256 }, (_, i) => SOURCE(i));
    let total = 0;
    OWN_EFFECT((ctx) => {
      CHECK("reader");
      let sum = 0;
      for (const input of inputs) sum += INPUT(input, ctx);
      total = sum;
    });
    return {
      run(round) {
        BATCH(() => {
          for (let i = 0; i < inputs.length; i++) WRITE(inputs[i], round + i);
        });
        return total;
      },
      expected: (round) => 256 * round + (255 * 256) / 2,
    };
  },
};
