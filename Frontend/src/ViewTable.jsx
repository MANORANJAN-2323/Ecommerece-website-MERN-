import './ViewTable.css';
const ViewTable= (props)=>{
    return(
        <>
            <table className="viewtable-outer">
             
                    <thead className="viewtable-head">
                        <tr className="viewrow1">
                            <th className="viewheading">productname</th>
                            <th className="viewheading">customername</th>
                            <th className="viewheading">stock</th>
                            <th className="viewheading">price</th>
                            <th className="viewheading">Actions</th>
                        </tr> 
                        </thead>
                        <tbody className="viewtable-body">
                            {props.info1.length>0?(
                                props.info1.map((website)=>( 
                                <tr className="viewrow2" key={website.id}>
                                <td className="viewdata">{website.productname}</td>
                                <td className="viewdata">{website.customername}</td>
                                <td className="viewdata">{website.stock}</td>
                                <td className="viewdata">{website.price}</td>
                                <td><button className="viewbutton1" onClick={()=>props.editrow(website)}>Update</button>
                                <button  className="viewbutton2" onClick={()=>props.info3(website.id)}>Delete </button></td>
                            </tr>))
                            ):(
                                <p>no data</p>
                            )}
                           
                        </tbody>
                   
                </table>
        </>
    )
}
export default ViewTable