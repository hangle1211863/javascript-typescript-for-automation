const ENV = process.env.BASE_URL || "dev";
let timeOut = 0;
console.log(`Môi trường test: ${ENV}`);
switch (ENV) {
    case 'dev':
        console.log(timeOut = 60000);
        break;
    case 'staging':
        console.log(timeOut = 30000);
        break;
    case 'prod':
        console.log(timeOut = 15000);
        break;
    default:
        console.log(timeOut = 60000);
        break;
}
console.log(`Time out: ${timeOut}`);
