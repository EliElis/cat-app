import { getApiData } from '@/mixins/index'

const catApiHeaders = () => ({ 'x-api-key': import.meta.env.VITE_CAT_API_KEY })

const catApi = {
  methods: {
    async getPhoto(breed = null) {
      return await getApiData(
        `https://api.thecatapi.com/v1/images/search?limit=1&breed_ids=${breed}&include_breeds=1&order=RAND`,
        catApiHeaders()
      )
    },

    async getBreeds() {
      return await getApiData('https://api.thecatapi.com/v1/breeds/', catApiHeaders())
    }
  }
}

export async function getFakeApiInfo(id) {
  return await getApiData(`/api/cat/${id}`)
}

export default catApi
