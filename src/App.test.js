import {render,screen,fireEvent} from '@testing-library/react'
import App from './App'
test('menu, page navigation and project filters',()=>{
window.history.replaceState({},'', '/')
render(<App/>)
const click=name=>fireEvent.click(screen.getByRole('link',{name}))
fireEvent.click(screen.getByLabelText('Open navigation'))
fireEvent.keyDown(screen.getByLabelText('Close navigation'),{key:'Escape'})
expect(screen.getByLabelText('Open navigation')).toHaveFocus()
for(const name of ['About','Skills','Experience','TafutaWorks','Contact','Home','Projects']){
click(name)
expect(window.location.pathname).toBe(name==='Home'?'/':'/'+name.toLowerCase())
expect(screen.getByRole('heading',{level:1})).toBeVisible()
}
for(const [name,count] of [['Web',2],['Mobile',1],['Backend',1],['AI & data',1],['All',5]]){
fireEvent.click(screen.getByRole('button',{name}))
expect(screen.getAllByRole('article')).toHaveLength(count)
}
})
