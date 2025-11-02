const parseArgs = () => {
  const args = process.argv.slice(2);

  const parsedArgs = args.reduce((acc, cur, i) => {
    if (i % 2 === 0) {
      const propName = cur.replace(/^--/, "");
      const value = args[i + 1];
      acc.push(`${propName} is ${value}`);
    }
    return acc;
  }, []);

  console.log(parsedArgs.join(", "));
};

parseArgs();
