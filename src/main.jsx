import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import Model from './Model.jsx'
import View from './View.jsx'
import Control from './Control.jsx'

const model = new Model()
const control = new Control(model)

const container = document.getElementById('root')
const root = createRoot(container)

root.render(
  <StrictMode>
    <View control={control} />
  </StrictMode>
)