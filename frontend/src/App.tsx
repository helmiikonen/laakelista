import "./App.css"
import { useState, useEffect } from "react"
import { 
  searchMedicines, 
  addUserMedicine, 
  getUserMedicines, 
  updateUserMedicine,
  deleteUserMedicine,
  getCurrentUser, 
  logout,
  deleteAccount
} from "./api"
import { Box, Button, Typography, AppBar, Toolbar } from "@mui/material"
import { Logout } from "@mui/icons-material" 
import type { Medicine, UserMedicine } from "./types"
import SearchMedicine from "./components/SearchMedicine"
import UserMedicineList from "./components/UserMedicineList"
import DuplicateMedicineDialog from "./components/DuplicateMedicineDialog"
import DeleteMedicineDialog from "./components/DeleteMedicineDialog"
import AddMedicineDialog from "./components/AddMedicineDialog"
import EditMedicineDialog from "./components/EditMedicineDialog"
import SearchResults from "./components/SearchResults"
import AuthForm from "./components/AuthForm"
import UserSettings from "./components/UserSettings"
import PillIcon from "./assets/pill_icon.svg"
import SettingsIcon from "@mui/icons-material/Settings"
import HomeIcon from "@mui/icons-material/Home"

function App() {
  const [search, setSearch] = useState("")
  const [searchedTerm, setSearchedTerm] = useState("")
  const [searching, setSearching] = useState(false)
  const [medicines, setMedicines] = useState<Medicine[]>([])
  const [error, setError] = useState("")
  const [page, setPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [loadingUserMedicines, setLoadingUserMedicines] = useState(true)
  const [userMedicines, setUserMedicines] = useState<UserMedicine[]>([])
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null)
  const [editingUserMedicine, setEditingUserMedicine] = useState<UserMedicine | null>(null)
  const [deletingUserMedicine, setDeletingUserMedicine] = useState<UserMedicine | null>(null)
  const [duplicateMedicine, setDuplicateMedicine] = useState<Medicine | null>(null)
  const [currentUser, setCurrentUser] = useState<{
    id: string
    userName: string
  } | null>(null)
  const [checkingAuth, setCheckingAuth] = useState(true)
  const [openSettings, setOpenSettings] = useState(false)

  const pageSize = 10

  useEffect(() => {
    async function checkAuth() {
      try {
        const user = await getCurrentUser()
        setCurrentUser(user)
      } catch {
        setCurrentUser(null)
      } finally {
        setCheckingAuth(false)
      }
    }

    checkAuth()
  }, [])

  useEffect(() => {
    if (!checkingAuth && currentUser) {
      loadUserMedicines()
    }
  }, [currentUser, checkingAuth])

  async function handleLogin() {
    const user = await getCurrentUser()
    setCurrentUser(user)
    setOpenSettings(false)
  }

  async function handleLogout() {
    try {
      await logout()
      setCurrentUser(null)
      setUserMedicines([])
    } catch {
      // Uloskirjautuminen epäonnistui.
    }
  }

  async function handleAdd(
    purpose: string,
    dosage: string,
    regularMedicine: boolean,
    prescriptionStatus: string | null,
    notes: string
  ) {
    if (!selectedMedicine) return

    try {
      await addUserMedicine({
        medicineId: selectedMedicine.id,
        purpose,
        dosage,
        regularMedicine,
        prescriptionStatus,
        notes: notes || null,
      })

      setSelectedMedicine(null)
      handleReset()
      await loadUserMedicines()
    } catch (error) {
      if (
        error instanceof Error &&
        "status" in error &&
        error.status === 409
      ) {
        setDuplicateMedicine(selectedMedicine)
        return
      }

      setError("Lääkkeen lisääminen epäonnistui.")
    }
  }

  function handleAddClick(medicine: Medicine) {
    const alreadyExists = userMedicines.some(
      userMedicine => userMedicine.medicineId === medicine.id
    )
    if (alreadyExists) {
      setDuplicateMedicine(medicine)
      return
    }
    setSelectedMedicine(medicine)
  }

  async function loadUserMedicines() {
    try {
      setLoadingUserMedicines(true)
      const res = await getUserMedicines()
      setUserMedicines(res)
    } catch {
      setError("Lääkityslistan hakeminen epäonnistui.")
    } finally {
      setLoadingUserMedicines(false)
    }
  }

  async function handleSearch(pageNumber: number) {
    if (!search.trim()) {
      return
    }
    try {
      setError("")
      setSearching(true)
      const res = await searchMedicines(search, pageNumber, pageSize)
      setTotalCount(res.totalCount)
      setMedicines(res.items ?? res)
    } catch {
      setError("Lääkkeiden haku epäonnistui.")
      setMedicines([])
      setTotalCount(0)
    } finally {
      setSearching(false)
    }
  }

  const handleNewSearch = () => {
    setPage(1)
    handleSearch(1)
    setSearchedTerm(search)
  }

  const handleReset = () => {
    setError("")
    setSearch("")
    setSearchedTerm("")
    setMedicines([])
    setTotalCount(0)
    setPage(1)
  }

  const handleNextPageClick = () => {
    const nextPage = page + 1
    setPage(nextPage)
    handleSearch(nextPage)
  }

  const handlePreviousPageClick = () => {
    const previousPage = page - 1
    setPage(previousPage)
    handleSearch(previousPage)
  }

  const viewSettings = () => {
    setOpenSettings(!openSettings)
    handleReset()
  }

  const handleClickDelete = (userMedicine: UserMedicine) => {
    setDeletingUserMedicine(userMedicine)
  }

  const confirmDelete = () => {
    if (deletingUserMedicine != null) {
      handleDelete(deletingUserMedicine)
      setDeletingUserMedicine(null)
    }
  }

  const deleteAll = (userMedicines: UserMedicine[]) => {
    userMedicines.forEach(medicine => {
      handleDelete(medicine)
    })
  }

  const handleDeleteAccount = async (password: string) => {
    await deleteAccount(password)
    setCurrentUser(null)
  }

  async function handleDelete(userMedicine: UserMedicine) {
    try {
      await deleteUserMedicine(userMedicine.id)
      await loadUserMedicines()
    } catch {
      setError("Lääkkeen poistaminen epäonnistui.")
    }
  }

  function handleEdit(userMedicine: UserMedicine) {
    setEditingUserMedicine(userMedicine)
  }

  function handleDuplicateEdit() {
    if (!duplicateMedicine) return

    const existingUserMedicine = userMedicines.find(
      userMedicine =>
        userMedicine.medicineId === duplicateMedicine.id
    )

    if (existingUserMedicine) {
      setDuplicateMedicine(null)
      setEditingUserMedicine(existingUserMedicine)
    }
  }

  async function handleEditSave(
    purpose: string,
    dosage: string,
    regularMedicine: boolean,
    prescriptionStatus: string | null,
    notes: string
  ) {
    if (!editingUserMedicine) {
      return
    }

    try {
      await updateUserMedicine(
        editingUserMedicine.id,
        {
          medicineId: editingUserMedicine.medicineId,
          purpose,
          dosage,
          regularMedicine,
          prescriptionStatus,
          notes: notes || null,
        }
      )
      setEditingUserMedicine(null)
      handleReset()
      await loadUserMedicines()
    } catch {
      setError("Lääkkeen muokkaaminen epäonnistui.")
    }
  }

  if (checkingAuth) {
    return <Box sx={{ p: 4, textAlign: "center" }}>Ladataan...</Box>
  }

  if (!currentUser) {
    return <AuthForm onLogin={handleLogin} />
  }

  return (
    <div className="app">
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", minWidth: 0 }}>
              <Box
                component="img"
                src={PillIcon}
                alt="Lääkelista"
                sx={{
                  width: 36,
                  height: 36,
                  mr: 1.5,
                  flexShrink: 0,
                }}
              />

              <Typography
                variant="h6"
                noWrap
                sx={{ 
                  color: "primary.contrastText",
                  display: { xs: "none", sm: "block" } 
                }}
              >
                Lääkelista
              </Typography>
            </Box>

            <Typography
              variant="h6"
              sx={{
                color: "primary.contrastText",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              Tervetuloa, {currentUser?.userName}!
            </Typography>

            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Button 
                sx={{
                  color: "#FFFFFF",
                  borderColor: "#FFFFFF",
                  "&:hover": {
                    borderColor: "#FFFFFF",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
                variant="outlined"
                onClick={viewSettings}
                startIcon={
                  openSettings
                    ? <HomeIcon />
                    : <SettingsIcon />
                }
              >
                {openSettings ? "Etusivulle" : "Tilin asetukset"}
              </Button>

              <Button
                sx={{
                  color: "#FFFFFF",
                  borderColor: "#FFFFFF",
                  "&:hover": {
                    borderColor: "#FFFFFF",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
                variant="outlined"
                onClick={handleLogout}
                startIcon={<Logout />}
              >
                Kirjaudu ulos
              </Button>
            </Box>
          </Toolbar>
        </AppBar>
      </Box>
      <Box 
        sx={{
          marginTop: 5,
          display: "flex",
          flexDirection: "column",
          width: "100%",
          justifyContent:"center",
          alignItems:"center"
        }}>
      {openSettings ? 
        <UserSettings 
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
          userMedicines={userMedicines}
          onDeleteMedicines={deleteAll}
          onDeleteAccount={handleDeleteAccount}
        /> 
      :

      <>
        <UserMedicineList
          userMedicines={userMedicines}
          loading={loadingUserMedicines}
          onEdit={handleEdit}
          onDelete={handleClickDelete}
        />

        <SearchMedicine
          search={search}
          onSearchChange={setSearch}
          onSearch={handleNewSearch}
          onReset={handleReset}
        />

        <AddMedicineDialog
          medicine={selectedMedicine}
          onAdd={handleAdd}
          onClose={() => setSelectedMedicine(null)}
        />

        <EditMedicineDialog 
          editingUserMedicine={editingUserMedicine}
          onClose={() => setEditingUserMedicine(null)}
          onSave={handleEditSave}        
        />

        <DuplicateMedicineDialog
          medicine={duplicateMedicine}
          onClose={() => setDuplicateMedicine(null)}
          onEdit={handleDuplicateEdit}
        />

        <DeleteMedicineDialog
          open={deletingUserMedicine !== null}
          onClose={() => setDeletingUserMedicine(null)}
          onConfirm={confirmDelete}
        />

        <SearchResults 
          searching={searching}
          medicines={medicines}
          searchedTerm={searchedTerm}
          totalCount={totalCount}
          pageSize={pageSize}
          page={page}
          error={error}
          handleNextPageClick={handleNextPageClick}
          handlePreviousPageClick={handlePreviousPageClick}
          handleAddClick={handleAddClick}
        />
      </>
      }
    </Box>
    </div>
  )
}

export default App

