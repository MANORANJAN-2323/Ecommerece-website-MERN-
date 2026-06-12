import { useEffect, useState } from "react";
import './Edituser.css';

const Edituser=(props)=>{
    const [editweb1,seteditweb1]=useState(props.currentweb)
    const handleInput=(event)=>{
        const{name,value}=event.target 
        seteditweb1({...editweb1,[name]:value})
    }

    useEffect(()=>{
        seteditweb1(props.currentweb)
},[props])
    return(
        <div className="edit-outer">
            <form className="edit-form" onSubmit={
                event=>{
                    event.preventDefault()
                    if(!editweb1.productname || !editweb1.customername || !editweb1.stock || !editweb1.price)return;
                    props.updateweb1(editweb1.id,editweb1)
                }
            }>
                <label className="editlabel">productname</label>
                <input  className="editinput" type="text" name="productname"onChange={handleInput} value={editweb1.productname}/><br/>
                <label className="editlabel">customername</label>
                <input  className="editinput" type="text" name="customername" onChange={handleInput} value={editweb1.customername}/><br/>
                <label className="editlabel">stock:</label>
                <input  className="editinput" type="number" name="stock" onChange={handleInput} value={editweb1.stock}/><br/>
                <label className="editlabel">price:</label>
                <input className="editinput" type="number" name="price" onChange={handleInput}  value={editweb1.price}/><br/>
                <button  className="editbutton1" type="submit">Edit</button>
                <button  className="editbutton2" type="submit" onClick={()=>props.editrow(false)}>Clear</button>
            </form>
        </div>
    )
}
export default Edituser