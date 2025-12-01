import { useEffect, useState } from "react"
import api from "../api"
import { Box, Grid, Button, Typography, TextField, Dialog } from "@mui/material"
import IconButton from "@mui/material/IconButton"
import DeleteIcon from "@mui/icons-material/Delete"

export default function ShortLinksGrid({ category }) {
  const [page, setPage] = useState(1)
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)
  const [longUrl, setLongUrl] = useState("")
  const [customCode, setCustomCode] = useState("")
  const [open, setOpen] = useState(false) // dialog open
  const limit = 12

  // Load short URLs
  const load = async () => {
    const { data } = await api.get(`/shorten`, {
      params: { categoryId: category._id, page, limit }
    })
    const serverItems = data.data || []
    const placeholders = Array(limit - serverItems.length).fill({ empty: true })
    setItems([...serverItems, ...placeholders])
    setTotal(data.pagination?.total || 0)
  }

  useEffect(() => { setPage(1) }, [category])
  useEffect(() => { load() }, [page, category])

  // Create new short URL
  const createShortUrl = async () => {
    if (!longUrl.trim()) return alert("Please enter a URL")
    try {
      await api.post("/shorten", {
        longUrl,
        categoryId: category._id,
        customCode: customCode.trim() || undefined
      })
      setLongUrl("")
      setCustomCode("")
      setOpen(false)
      load()
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create short URL")
    }
  }

  // Delete short URL
  const deleteShortUrl = async (id) => {
    if (!window.confirm("Are you sure you want to delete this short URL?")) return
    try {
      await api.delete(`/shorten/${id}`)
      load()
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete short URL")
    }
  }

  return (
    <Box sx={{ width: "100%", display: "flex", justifyContent: "center" }}>
      <Box sx={{ width: 800 }}>

        {/* Title + Create Button */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Typography variant="h4">{category.name}</Typography>
          <Button variant="contained" onClick={() => setOpen(true)}>Create Short URL</Button>
        </Box>

        {/* GRID */}
        <Grid container spacing={1}>
          {(items || []).map((item) => (
            <Grid item xs={2} key={item._id || Math.random()}>
              <Box
                sx={{
                  width: "200px",
                  height: 100,
                  border: "1px solid #ddd",
                  padding: 1,
                  textAlign: "center",
                  borderRadius: 1,
                  cursor: item.empty ? "default" : "pointer",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  margin: 2,
                  position: "relative",
                  transition: "0.2s",
                  "&:hover": {
                    backgroundColor: item.empty ? "inherit" : "#f5f5f5",
                    transform: item.empty ? "none" : "scale(1.04)"
                  }
                }}
                onClick={() => item.shortUrl && window.open(item.shortUrl, "_blank")}
              >
                {!item.empty && (
                  <>
                    <Typography sx={{ fontSize: "30px", fontWeight: "bold" }} component="strong">
                      {item.code}
                    </Typography>
                    {/* DELETE ICON */}
                    <IconButton
                      size="small"
                      sx={{ position: "absolute", top: 2, right: 2 }}
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteShortUrl(item._id)
                      }}
                    >
                      <DeleteIcon fontSize="small" color="error" />
                    </IconButton>
                  </>
                )}
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* PAGINATION */}
        <Box sx={{ mt: 4, display: "flex", justifyContent: "center", alignItems: "center", gap: 2 }}>
          <Button disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Prev</Button>
          <Typography>Page {page}</Typography>
          <Button disabled={(page * limit) >= total} onClick={() => setPage(p => p + 1)}>Next</Button>
        </Box>

        {/* CREATE SHORT URL DIALOG - style like Categories */}
        <Dialog open={open} onClose={() => setOpen(false)}>
          <Box sx={{ p: 3, width: 400 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Create Short URL</Typography>

            <TextField
              label="Long URL"
              value={longUrl}
              fullWidth
              size="small"
              onChange={(e) => setLongUrl(e.target.value)}
              sx={{ mb: 2 }}
            />
            <TextField
              label="Custom Code (optional)"
              value={customCode}
              fullWidth
              size="small"
              onChange={(e) => setCustomCode(e.target.value)}
              sx={{ mb: 2 }}
            />

            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
              <Button onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="contained" onClick={createShortUrl}>Create</Button>
            </Box>
          </Box>
        </Dialog>

      </Box>
    </Box>
  )
}
