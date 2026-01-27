import Banner from '../Picture/BannerImage.png'
import '../StylesHomePage/HealthAppointment.sass'

function Home() {

  const handleSend = () => {
    const inputs = document.querySelectorAll(".inputarea input")
    let message = ""

    inputs.forEach((input, index) => {
      message += `Field ${index + 1}: ${input.value}\n`
    })

    const mailtoLink =
      "compose=:ariaweiwei75@gmail.com" +
      "?subject=" + encodeURIComponent("Health Check Data") +
      "&body=" + encodeURIComponent(message)
https://mail.google.com/mail/u/0/#inbox?compose=ZtjgtWzJpcMgVxxQKZqwcfxBRQsGfFGVDngGqRlHZrSrvsZhHhBVhjCRMpflhGztDmPVjvzpfkblvxRXnFNpTbQkvhjdsqPLnmzdjNMXMhQzhxRrkjfrwnKMLCxgLMpWPMThGJMglZtCRlgGXtpBlmL
    window.open(mailtoLink)
  }

  return (
    <div className="container">

      <div className="topSection">
        <div className="headMain">
          <h1 className="Heading">
            Did A Daily Health Check <br />
            For Naturally ill pets
          </h1>
        </div>

        <div className="banner">
          <img src={Banner} alt="banner" />
        </div>
      </div>

      <div className="inputarea">
        <div className="next">
          <input type="text" />
          <input type="text" />
          <input type="text" />
        </div>
        <div className="next">
          <input type="text" />
          <input type="text" />
          <input type="text" />
        </div>

        <button type="button" className='btngetsrtart' onClick={handleSend}>
          Send
        </button>
      </div>

    </div>
  )
}

export default Home
