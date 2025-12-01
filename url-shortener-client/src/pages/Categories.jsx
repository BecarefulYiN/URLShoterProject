import { useEffect, useState } from "react"
import api from "../api"
import {
  Box, Button, TextField, List, ListItem, ListItemButton,
  ListItemText, Typography, IconButton, Dialog
} from "@mui/material"
import DeleteIcon from "@mui/icons-material/Delete"

export default function Categories({ onSelectCategory }) {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState("")
  const [open, setOpen] = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const [deleteName, setDeleteName] = useState("")

  // Ask for confirmation
  const askDelete = (id, name) => {
    setDeleteId(id)
    setDeleteName(name)
    setOpen(true)
  }

  // Confirm delete
  const confirmDelete = async () => {
    await api.delete(`/categories/${deleteId}`)
    setOpen(false)
    load() // reload after delete
  }

  const load = async () => {
    const { data } = await api.get("/categories")
    setCategories(data)
  }

  const add = async () => {
    if (!name.trim()) return
    await api.post("/categories", { name })
    setName("")
    load()
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 1 }}>
        Categories
      </Typography>

      {/* Add category input */}
      <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
        <TextField
          fullWidth
          label="New category name"
          value={name}
          size="small"
          onChange={e => setName(e.target.value)}
        />
        <Button variant="contained" onClick={add}>Add</Button>
      </Box>

      {/* Category list */}
      <List>
        {categories.map(c => (
          <ListItem
            key={c._id}
            secondaryAction={
              <IconButton
                edge="end"
                onClick={() => askDelete(c._id, c.name)}
              >
                <DeleteIcon color="error" />
              </IconButton>
            }
          >
            <ListItemButton onClick={() => onSelectCategory(c)}>
              <ListItemText primary={c.name} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Confirmation delete dialog */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <Box sx={{ p: 3, width: 300 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Delete Category
          </Typography>

          <Typography sx={{ mb: 2 }}>
            Are you sure you want to delete "<strong>{deleteName}</strong>"?
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
            <Button onClick={() => setOpen(false)}>Cancel</Button>

            <Button
              variant="contained"
              color="error"
              onClick={confirmDelete}
            >
              Delete
            </Button>
          </Box>
        </Box>
      </Dialog>
    </Box>
  )
}
