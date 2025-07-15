import ProfileCard from "../notification/Cards";
import ProfileForm from "./from";


export default function EditProfileFrom(){
    return(
        <div className="bg-[#f6f7fb] flex flex-col md:flex-row gap-8 p-6">
            <ProfileCard/>
            <ProfileForm/>  
        </div>
    )
}