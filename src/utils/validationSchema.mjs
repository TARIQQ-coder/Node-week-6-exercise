export const createUserValidationSchema = {
  username: {
    in: ["body"],
    isString: { errorMessage: "Username should be a string"},
    notEmpty: { errorMessage: "Should not be empty"},
    isLength: {
      options:{
        min: 3,
        max:20
      },
      errorMessage: "Username must be between 3 and 20 characters long"
    }
  },
  email: {
    in: ["body"],
    isEmail: { errorMessage: "Invalid Email format"},
    notEmpty: { errorMessage: "Email should not be empty"}
  },
  password: {
    in: ["body"],
    isString: { errorMessage: "Password must be a string" },
    notEmpty: { errorMessage: "Password should not be empty" },
    isLength: {
      options: { min: 3, max: 50 },
      errorMessage: "Password must be between 6 and 50 characters long",
    }
  }
}

export const useIdParamSchema = {
  id: {
    in: ["params"],
    isMongoId: {
      errorMessage: "Invalid userId"
    },
    trim: true
  }
}