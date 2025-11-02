import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Form from './form';
import {Blog} from './blog'

function RouterRoot() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Form/>}/>
        <Route path='/blog' element={<Blog/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default RouterRoot