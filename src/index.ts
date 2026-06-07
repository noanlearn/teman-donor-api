import dotenv from 'dotenv'
import app from './app'
import { testConnection } from './config/database'

dotenv.config()

const PORT = process.env.PORT || 3000

const start = async () => {
  await testConnection()
  app.listen(PORT, () => {
    console.log(`🩸 TemanDonor API running on port ${PORT}`);
  })
}


start()