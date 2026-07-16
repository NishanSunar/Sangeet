import { User } from "../models/userModel"
export const authCallback = async(req, res)=>{
    try{
        const {id, firstName, lastName, imageUrl} = req.body

        //check if user already exist
        const user = await User.findOne({clerkId: id})
        if(!user){
            await User.create({
                clerkId : id,
                fullName: `${firstName} ${lastName}`
            })
        }
        res.status(200).json({success: true})

    }catch(error){
        console.log("Error in the auth callback", error)
        res.status(500).json({message: "Internal server error"});
    }
}