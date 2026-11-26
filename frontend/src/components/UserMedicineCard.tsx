import type { UserMedicine } from "../types"
import {
  Typography,
  Box,
  Chip,
  IconButton,
  Tooltip
} from "@mui/material"
import InfoIcon from '@mui/icons-material/Info';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

type UserMedicineCardProps = {
  userMedicine: UserMedicine
  onDelete: (userMedicine: UserMedicine) => void
  onEdit: (userMedicine: UserMedicine) => void
}

function UserMedicineCard({
  userMedicine,
  onDelete,
  onEdit,
}: UserMedicineCardProps) {

  return (
      <Box>
        <Box 
          sx={{
            margin: 2,
            display:"grid", 
            gridTemplateColumns: "1.5fr 1.5fr 1fr 1fr 1fr",
            justifyItems:"stretch",
            gap: 2
          }}>
            <Box 
              sx={{
                display:"grid", 
                gridTemplateRows: "1fr 1fr",
                justifyItems: "left"
              }}>
              <Typography variant="subtitle1">
                {userMedicine.medicineName}
              </Typography>
              <Typography variant="body2"
                sx={{width: "100%", textAlign: "left"}}>
                {userMedicine.medicineStrength}
              </Typography>
            </Box>
            
            <Typography variant="body2"
              sx={{width: "100%", textAlign: "left"}}>
              {userMedicine.dosage}
            </Typography>
            <Typography variant="body2"
              sx={{width: "100%", textAlign: "left"}}>
              {userMedicine.purpose}
            </Typography>
            <Chip sx={{marginRight: 1}}
              label={userMedicine.prescriptionStatus === "R" ? "Reseptilääke" : "Itsehoitolääke"}
              size="small"
              color={userMedicine.prescriptionStatus === "R" ? "warning" : "success"}
            />
            <Box sx={{display: "flex", flexDirection: "row", justifyItems: "stretch", gap: 1}}>
              <Tooltip 
                title={userMedicine.notes? userMedicine.notes : "Ei lisätietoja"}
                placement="top"
              >
                <IconButton color="primary">
                  <InfoIcon/>
                </IconButton>
              </Tooltip>
              <Tooltip 
                title="Muokkaa" 
                placement="top"
              >
                <IconButton
                  onClick={() => onEdit(userMedicine)}
                  color="primary"
                >
                  <EditIcon/>
                </IconButton>
              </Tooltip>
              <Tooltip 
                title="Poista"
                placement="top"
              >
                <IconButton
                  onClick={() => onDelete(userMedicine)}
                  color="primary"
                >
                  <DeleteIcon/>
                </IconButton>
              </Tooltip>
            </Box>
        </Box>
      </Box>
  )
}

export default UserMedicineCard