const config = {
  baseUrl: 'https://crm.anhtester.com',
  timeout: 30000,
  headless: true,
};

for(const key of Object.keys(config)){
    console.log(`${key}=${config[key]}`)
};
console.log(Object.entries(config));
console.log(Object.keys(config));
console.log(Object.values(config))
for(const key of Object.keys(config)){
    console.log(`${key}: ${config[key]}`)
}
for(const key of Object.keys[config]){
    console.log(`${key}=${config[key]}`)
}