import { useEffect } from 'react'
import axios from './apis/axiosConfig'
import MainRoutes from './routes/MainRoutes'
import Nav from './Components/Nav'
import { asyncCurrentUser } from './store/actions/userAction'
import { useDispatch, useSelector } from 'react-redux'
// import { asyncLoadProducts } from './store/actions/ProductsAction'

const App = () => {

  const{ user }= useSelector((state)=>state.userReducer);
  // const {products}= useSelector((state)=>state.productReducer)
 
const dispatch = useDispatch()
  useEffect(()=>{
    dispatch(asyncCurrentUser())
  },[dispatch])

  useEffect(()=>{
    !user && dispatch(asyncCurrentUser())
  },[user])

  // useEffect(()=>{
  //   products.length == 0 && dispatch(asyncLoadProducts())
  // },[products])


  return (
    <>
    <div className='bg-gray-50 min-h-screen'>
      
    <Nav/>
    <MainRoutes/>
    </div>
    </>
   
  )
}

export default App