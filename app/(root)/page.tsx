
import HeaderBox from '@/components/HeaderBox'
import TotalBalanceBox from '@/components/TotalBalanceBox'
import Rightsidebar from '@/components/Rightsidebar';

const Home = () => {

const  loggedin = {firstName: 'Olumide' , lastName: 'Ayeni', email: 'olumide.ayeni@example.com'};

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

RECENT TRANSACTIONS
    </div>
    
    <Rightsidebar
    user = {loggedin}
    transactions = {[]}
    banks = {[{currentBalance: 1250.35}, {currentBalance: 2500.70}]}
    />

  </section>
  )
}

export default Home
