import "./Item.css";

export default function Item({data, deleteStudent}) {
    
    const avatarUrl = data.gender === "Male" 
        ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name}&gender=male`
        : `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name}&gender=female&hair=long`;

    return (
        <div className="list-item">
            
            <img src={avatarUrl} alt={data.name} className="avatar" />

            <span className="name">{data.name}</span>

        
            <button className="btn-delete" onClick={()=>deleteStudent(data.id)}>
                ลบ
            </button>
        </div>
    );
}