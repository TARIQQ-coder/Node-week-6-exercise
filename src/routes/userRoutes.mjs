import { Router } from "express";
import {
  createUserValidationSchema,
  useIdParamSchema,
} from "../utils/validationSchema.mjs";
import { checkSchema, matchedData, validationResult } from "express-validator";
import { User } from "../mongoose/schemas/User.mjs";

const router = Router();

// Create new Users
router.post("/", checkSchema(createUserValidationSchema), async (req, res) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // get validated body only
    const data = matchedData(req, { locations: ["body"] });
    console.log("Validated User:", data);

    const newUser = new User(data);
    const savedUser = await newUser.save();

    console.log("New Saved User:", savedUser);
    res.status(201).send(savedUser);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Failed to create User", error: error.message });
  }
});

// Get all users
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).send(users);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

// Updating a user's info using their ID

router.put(
  "/:id",
  //Ensures id is a valid ObjectId before DB query
  checkSchema(useIdParamSchema),
  //Ensures new data follows schema rules
  checkSchema(createUserValidationSchema),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const data = matchedData(req, { locations: ["body"] });

    try {
      const updatedUser = await User.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
      });
      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }
      res.send(updatedUser);
      console.log(updatedUser);
    } catch (error) {
      res
        .status(500)
        .json({ message: "Failed to update user", error: error.message });
    }
  }
);

router.delete("/:id",checkSchema(useIdParamSchema),async(req,res) => {
  const errors = validationResult(req);

  if(!errors.isEmpty()){
    res.status(400).json({ errors: errors.array()})
  }

  const { id } = req.params;

  try {
    const deletedUser = await User.findByIdAndDelete(id);
    if(!deletedUser){
     return res.status(404).json({ message: "User not found"})
    }
    res.json({message: "User successfully deleted"})
    console.log(deletedUser)
  } catch (error) {
    res.status(500).json({message: "Failed to delete user", error: error.message})
  }
})

export default router;
