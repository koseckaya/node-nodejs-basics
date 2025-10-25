const parseEnv = () => {
    const envList = process.env;
    const argsArr = Object.keys(envList).reduce((acc, arg, i, args) => {
        if (arg.startsWith('RSS_')) {
            return [...acc, `${arg}=${envList[arg]}`];
        }
        return acc;
    }, []);

    if (argsArr.length > 0) {
        console.log(argsArr.join(', \n'));
    } else {
        console.log('No arguments provided.');
    }
};

parseEnv();
