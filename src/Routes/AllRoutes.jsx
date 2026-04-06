import {Routes, Route} from 'react-router'
import { Dashboard, Help, Profile, Report, Setting, Users } from '../pages'
const AllRoutes = () => {
  return (
    <Routes>
      <Route path='/' element = {<Dashboard/>}/>
      <Route path='profile' element = {<Profile/>}/>
      <Route path='help' element = {<Help/>}/>
      <Route path='report' element = {<Report/>}/>
      <Route path='setting' element = {<Setting/>}/>
      <Route path='users' element = {<Users/>}/>
    </Routes>
  )
}

export default AllRoutes
