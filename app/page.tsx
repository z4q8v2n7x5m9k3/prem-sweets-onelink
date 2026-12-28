import HomeCard from './components/HomeCard'
import HomePage from './components/HomePage'
import Loader from './components/Loader'

export default function Home() {
  return (
    <>
      <Loader />
      <HomePage card={<HomeCard />} />
    </>
  )
}
