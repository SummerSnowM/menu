

function Category({ title, foods }) {
  return (
    <div>
      <h2>{title}</h2>
      {foods}
    </div>
  )
}

function NutritionalInfo({ nutritionInfo }) {
  return (
    <div>
      <p>Calories: {nutritionInfo?.calories} kcal</p>
      <p>Protein: {nutritionInfo?.protein} g</p>
      <p>Carbs: {nutritionInfo?.carbs} g</p>
      <p>Fat: {nutritionInfo?.fat} g</p>
    </div>
  )
}

function MenuItem({ name, price, nutritionInfo }) {
  return (
    <>
      <p>
        <strong>{name}</strong> | {price}
      </p>
      <NutritionalInfo nutritionInfo={nutritionInfo} />
    </>
  )
}
const friedChicken = (
  <>
    <MenuItem
      name={"2pc Fried Chicken Set"}
      price={"RM 10.00"}
      nutritionInfo={{ calories: 540, protein: 31, carbs: 35, fat: 29 }}
    />

    <MenuItem
      name={"6 piece nugget"}
      price={"RM 6.00"}
      nutritionInfo={{ calories: 270, protein: 13, carbs: 16, fat: 16 }}
    />
  </>
)

const desserts = (
  <>
    <MenuItem
      name={"Banana Cake"}
      price={"RM 10.00"}
      nutritionInfo={{ calories: 207, protein: 2, carbs: 33, fat: 6 }}
    />

    <MenuItem
      name={"Strawberry Pudding"}
      price={"RM 15.00"}
      nutritionInfo={{ calories: 270, protein: 1, carbs: 43, fat: 10 }}
    />
  </>
)

function App() {
  return (
    <>
      <h1>Uncle Haris Fried Chicken</h1>
      <Category title="Fried Chicken Saver Deals" foods={friedChicken} />
      <Category title="Yummy Desserts" foods={desserts} />
    </>
  )

}

export default App;