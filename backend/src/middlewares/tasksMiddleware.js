const validateFieldTtitle = (req,res,next) => {

    const { body } = req

    if(body.title == undefined){
      return res.status(400).json({msg: "O campo título é obrigatório!"})
    }
    if(body.title == ""){
      return res.status(400).json({msg: "O campo título não pode estar vazio!"})
    }

    next()

}
const validateFieldStatus = (req,res,next) => {

    const { body } = req

    if(body.status == undefined){
      return res.status(400).json({msg: "O campo status é obrigatório!"})
    }
    if(body.status == ""){
      return res.status(400).json({msg: "O campo status não pode estar vazio!"})
    }

    next()

}


module.exports = {
    validateFieldTtitle,
    validateFieldStatus
}