const variables = process.env;
const prefix = "RSS_";

const parseEnv = () => {
  const parsedVariables = Object.entries(variables)
    .filter(([key]) => key.startsWith(prefix))
    .map(([key, value]) => `${key}=${value}`)
    .join("; ");

  console.log(parsedVariables);
};

parseEnv();
