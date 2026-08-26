import react from 'react'


import HeaderBox from '@/components/HeaderBox'
import TotalBalanceBox from '@/components/TotalBalanceBox'

const Home = () => {

const  loggedin = {firstName: 'olumide'};

  return (
  <section className="home">
    <div className= "home-content">
<header className="home-header">
    <HeaderBox
      type="greeting"
      title= "welcome"
      user = {loggedin?.firstName || 'Guest'}
      subtext = "Access and manage your account and transaction efficently"

    />

<TotalBalanceBox
   
   accounts = {[]}
   totalBanks = {1}
   totalCurrentBalance= {1250.35}
/>

</header>
    </div>
  </section>
  )
}

export default Home
