import { Card, Grid, Icon } from "@mui/material";
import MDBox from "@/components/MDBox";
import MDTypography from "@/components/MDTypography";
import { useEffect, useState } from "react";
import { imageUpload } from "@/api/cropMaster";
import { enqueueSnackbar } from "notistack";
import { resolveFileUrl } from "@/utils/fileUrl";

export default function CropForm({ mode, cropData, onBack }) {

  // ================= FORM STATE =================
  const [form, setForm] = useState({
    cropTypeId: cropData?.cropTypeId || "",
    cropName: cropData?.cropName || "",
    cropProfileUrl: cropData?.cropProfileUrl || "",
   
  });

  // ================= IMAGE STATE =================
  const [thumbnail, setThumbnail] = useState(null);
  const [preview, setPreview] = useState(cropData?.cropProfileUrl || null);

  // ================= DUMMY DROPDOWNS (API later) =================
  
  const crops = ["Wheat", "Rice", "Maize"];

  // ================= HANDLERS =================
  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };


 
  const handleUpload = async (e) => {
      const file = e.target.files[0];
    const  folder="crop";
      if (!file) return;
  
      const localPreview = URL.createObjectURL(file);
      setPreview(localPreview);
  
      try {
        const data = await imageUpload(file,folder);
        if (data || data.url) {
          setForm((prev) => ({
            ...prev,
            cropProfileUrl: data.url,
          }));
          resolveFileUrl(data.url);
        }
      } catch (error) {
        console.error(error);
        enqueueSnackbar("Image upload failed", { variant: "error" });
      }
    };
  
    useEffect(() => {
      return () => {
        if (preview?.startsWith("blob:")) {
          URL.revokeObjectURL(preview);
        }
      };
    }, [preview]);
  

  const handleSubmit = () => {
    const payload = {
      ...form,
      thumbnail,
    };

    console.log(
      mode === "edit" ? "Update Learning Video" : "Create Learning Video",
      payload
    );

    onBack();
  };

  // ================= UI =================
  return (
    <Card sx={{ p: 4, mb: 4 }}>
      <MDTypography variant="h5" fontWeight="bold" mb={3}>
      Crop Master
      </MDTypography>

      <Grid container spacing={3}>
       

        {/* Crop */}
        <Grid item xs={12} md={6}>
          <select
            name="cropTypeId"
            value={form.cropTypeId}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">Crop Type</option>
            {crops.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Grid>

        {/* Title */}
        <Grid item xs={12} md={6}>
          <input
            type="text"
            placeholder="Crop Name *"
            name="cropName"
            value={form.cropName}
            onChange={handleChange}
            style={inputStyle}
          />
        </Grid>

        
        

       
      </Grid>

      {/* IMAGE UPLOAD */}
      <MDBox mt={4}>
        <MDTypography variant="button" fontWeight="medium" mb={1}>
         Crop Image
        </MDTypography>

        <MDBox
          component="label"
          sx={{
            width: 140,
            height: 140,
            borderRadius: "50%",
            border: "2px dashed #ccc",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          {preview ? (
            <img
              src={preview}
              alt="preview"
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
          ) : (
            <Icon fontSize="large">cloud_upload</Icon>
          )}
          <input type="file" hidden accept="image/*" onChange={handleUpload} />
        </MDBox>
      </MDBox>

      {/* BUTTONS */}
      <MDBox mt={4} textAlign="right">
        <button onClick={onBack} style={btnCancel}>
          Cancel
        </button>
        <button onClick={handleSubmit} style={btnSave}>
          Save
        </button>
      </MDBox>
    </Card>
  );
}

// ================= STYLES =================
const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const btnCancel = {
  padding: "10px 20px",
  marginRight: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  background: "#fff",
  cursor: "pointer",
};

const btnSave = {
  padding: "10px 20px",
  borderRadius: "8px",
  background: "#4CAF50",
  color: "#fff",
  border: "none",
  cursor: "pointer",
};
