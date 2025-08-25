const {writeFileSync, mkdirSync} = require('fs')

require('dotenv').config()

const targetPath = './src/environments/environment.ts'
const targetPathDev = './src/environments/environment.development.ts'
if (!process.env.GIPHY_API_KEY) {
  throw new Error('GIPHY_API_KEY is not set in the environment variables')
}

const envFileContent = `
export const environment = {
  giphyApiKey: '${process.env.GIPHY_API_KEY}',
  production: '${process.env.IMAGE_APP_ENV}',
  companyName: '${process.env.COMPANY_NAME}',
  companyNameDescription:
    '${process.env.COMPANY_NAME_DESCRIPTION}',
  giphyApiUrl: '${process.env.GIPHY_API_URL}',
};
`

mkdirSync('./src/environments', {recursive: true})
writeFileSync(targetPath, envFileContent)
writeFileSync(targetPathDev, envFileContent)    