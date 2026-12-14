let BASE_URL = 0;

baseUrl = BASE_URL || "https://anhtester.com";
console.log(`Môi trường test: ${baseUrl}`);

baseUrl = BASE_URL ?? "https://crm.anhtester.com";
console.log(`Môi trường test: ${baseUrl}`);
