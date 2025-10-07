import Card1 from "./Components/Card1"

function App() {

  return (
    <div className="container">
       <Card1 Heading="Samsung S22 ultra"/>
       <Card1 Heading="Apple 16 Pro Max" Display="6.3 Super Retina XDR120hz Display" Processor="Apple Bionic A18" Battery="3832Mah with 20W Fast Charging" Camera="48MP Main andf Ultrawide Camera with 2X OpticalZoom"/>
       <Card1 Heading="Redmi Note 15 Pro"/>
       <Card1/>
       <Card1/>
       <Card1/>
       <Card1/>
       <Card1/>
    </div>
  )
}

export default App
