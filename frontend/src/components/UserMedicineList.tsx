import { 
  Typography,
  CircularProgress,
  Box, 
  Paper,
  Divider
} from "@mui/material"
import PersonIcon from '@mui/icons-material/Person';
import type { UserMedicine } from "../types"
import UserMedicineCard from "./UserMedicineCard"

type UserMedicineListProps = {
  userMedicines: UserMedicine[]
  loading: boolean
  onEdit: (userMedicine: UserMedicine) => void
  onDelete: (userMedicine: UserMedicine) => void
}

function UserMedicineList({
  userMedicines,
  loading,
  onEdit,
  onDelete,
}: UserMedicineListProps) {

  return (
    
      <Paper
          elevation={2}
          sx={{
            padding: 2,
            width: "100%",
            maxWidth: 1000,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}
        >
      <Box sx={{display: "flex", flexDirection: "row", margin: 2}}>
        <PersonIcon fontSize="large"/>
        <Typography 
          variant="h5" 
          sx={{ marginBottom: 2, marginLeft: 2 }}
        >
          Omat lääkkeet
        </Typography>
      </Box>
      
      {loading ? 
        
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <CircularProgress size={24} />
          <p>Ladataan lääkkeitä...</p>
        </Box>
    : 
      
      userMedicines.length === 0 ? (
        <Typography sx={{margin:2}}>
          Lääkelistasi on tyhjä.
        </Typography>
      ) : (
        <div>
          
          <Paper
            sx={{
              margin: 1,
              paddingX: 2,
              width: "100%",
              display: "grid",
              justifyItems: "start"
            }}>
            <Typography variant="subtitle2" sx={{marginTop: 2}}>
              Säännölliset lääkkeet
            </Typography>
            <Paper elevation={0}
              sx={{
                backgroundColor: "background.default",
                marginY: 2,
                paddingY: 1,
                paddingX: 2,
                width: "100%",
                display: "grid",
                gridTemplateColumns: "1.5fr 1.5fr 1fr 1fr 1fr",
                justifyItems: "start"
              }}>
              <Typography variant="subtitle2">
                Lääke
              </Typography>
              <Typography variant="subtitle2">
                Annostus
              </Typography>
              <Typography variant="subtitle2">
                Käyttötarkoitus
              </Typography>
              <Typography variant="subtitle2" sx={{marginLeft: 1}}>
                Tyyppi
              </Typography>
              <Typography variant="subtitle2" sx={{marginLeft: 3}}>
                Toiminnot
              </Typography>
            </Paper>
            {userMedicines.map((userMedicine) => (
                userMedicine.regularMedicine ? 
                  <Box 
                    key={userMedicine.id}
                    sx={{
                      width: "100%",
                      boxSizing: "border-box",
                    }}>
                    <Divider />
                    <>
                    <UserMedicineCard 
                      userMedicine={userMedicine}
                      onEdit={onEdit}
                      onDelete={onDelete}
                    />
                    
                    </>
                    
                  </Box>
                : <></>
              ))}
          </Paper>    
              
          <Paper
            sx={{
              margin: 1,
              paddingX: 2,
              width: "100%",
              display: "grid",
              justifyItems: "start"
            }}>
            <Typography variant="subtitle2" sx={{marginTop: 2}}>
              Tarvittaessa otettavat lääkkeet
            </Typography>
            <Paper elevation={0}
              sx={{
                backgroundColor: "background.default",
                marginY: 2,
                paddingY: 1,
                paddingX: 2,
                width: "100%",
                display: "grid",
                gridTemplateColumns: "1.5fr 1.5fr 1fr 1fr 1fr",
                justifyItems: "start"
              }}>
              <Typography variant="subtitle2">
                Lääke
              </Typography>
              <Typography variant="subtitle2">
                Annostus
              </Typography>
              <Typography variant="subtitle2">
                Käyttötarkoitus
              </Typography>
              <Typography variant="subtitle2" sx={{marginLeft: 1}}>
                Tyyppi
              </Typography>
              <Typography variant="subtitle2" sx={{marginLeft: 3}}>
                Toiminnot
              </Typography>
            </Paper>
            {userMedicines.map((userMedicine) => (
                !userMedicine.regularMedicine ? 
                  <Box 
                    key={userMedicine.id}
                    sx={{
                      width: "100%",
                      boxSizing: "border-box",
                    }}>
                    <Divider />
                    <>
                    <UserMedicineCard 
                      userMedicine={userMedicine}
                      onEdit={onEdit}
                      onDelete={onDelete}
                    />
                    
                    </>
                    
                  </Box>
                : <></>
              ))}
          </Paper>  
              
            </div>  
        
      )}
      </Paper>
  )
}

export default UserMedicineList