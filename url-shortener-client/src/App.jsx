import { useState } from "react"
import { Box } from "@mui/material"
import Categories from "./pages/Categories"
import ShortLinksGrid from "./pages/ShortLinksGrid"

function App() {
  const [activeCategory, setActiveCategory] = useState(null)

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>

      {/* sidebar */}
      <Box sx={{ width: 250, borderRight: "1px solid #ddd", p: 2 }}>
        <Categories onSelectCategory={setActiveCategory} />
      </Box>


      {/* content */}
      <Box sx={{ flex: 1, p: 3 }}>
        {activeCategory
          ? <ShortLinksGrid category={activeCategory} />
          : <h1>Welcome Content Here</h1>
        }
      </Box>

    </Box>
  )
}

export default App
