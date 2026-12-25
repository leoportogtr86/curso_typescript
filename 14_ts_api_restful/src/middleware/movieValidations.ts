import {body, param} from "express-validator";
export const movieIdValidation = () => param("id").isMongoId().withMessage("ID inválido");
export const movieCreateValidation = () => [
  body().custom(value => {
    if (!value || typeof value !== "object" || Array.isArray(value) ||
        Object.keys(value).some(k=>!["title","rating","description","director","stars","poster"].includes(k)))
      throw new Error("Campos inválidos");
    return true;
  }),
  body("title").isString().isLength({min:5,max:200}),
  body("rating").isFloat({min:0,max:10}).toFloat(),
  body("description").isString().isLength({min:1,max:4000}),
  body("director").isString().isLength({min:1,max:200}),
  body("stars").optional().isArray({max:50}),
  body("stars.*").optional().isString().isLength({max:200}),
  body("poster").isURL({protocols:["http","https"],require_protocol:true}).isLength({max:2000})
];
