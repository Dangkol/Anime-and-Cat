import Cards from "../../Components/dattebayo"
import { useState,useEffect } from "react"
import axios from "axios"

const About = () => {
    const [data, setData] = useState(null)
    const baseUrl = "https://dattebayo-api.onrender.com";
    const fetchData = async () => {
      try {
        const apiResponse = await axios.get(`${baseUrl}/characters`)
        console.log("Fetched data:",apiResponse)
        setData(apiResponse.data.characters)



      }
       catch(error) {
        console.error("Error fetching data:", error)
      }
    }

    useEffect(() => {
      fetchData()
    }, []);

    return(
     <>
       <h1>Naruto Characters</h1>
   {/* <Greetings pageTitle="Home" name="Daniel"/> */}

   
   <Cards dattebayoData={data}/>
     </>
)
}

export default About