const parseArgs = () => {
    const args = process.argv.slice(2);
    const argsArr = args.reduce((resArr, item, index, arr) => {
        if (item.startsWith('--')) {
            return [...resArr, `${item.slice(2)} is ${arr[index + 1]}`];
        } else {
            return resArr;
        }
    }, []);

    console.log(argsArr.join(', \n'));
};

parseArgs();
