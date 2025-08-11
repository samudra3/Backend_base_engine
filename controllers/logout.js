const logout=(req,res)=>{
    res.clearCokkie('jwt');
}