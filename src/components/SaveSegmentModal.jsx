import React, { useState } from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import axios from "axios";

const schemaOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

const SaveSegmentModal = ({ open, onClose }) => {
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchema, setSelectedSchema] = useState("");
  const [addedSchemas, setAddedSchemas] = useState([]);

  const handleAddSchema = () => {
    if (selectedSchema && !addedSchemas.includes(selectedSchema)) {
      setAddedSchemas([...addedSchemas, selectedSchema]);
      setSelectedSchema("");
    }
  };

  const availableOptions = schemaOptions.filter(
    (opt) => !addedSchemas.includes(opt.value)
  );

  const handleSubmit = async () => {
    const schema = addedSchemas.map((key) => {
      const label = schemaOptions.find((opt) => opt.value === key)?.label;
      return { [key]: label };
    });

    const payload = {
      segment_name: segmentName,
      schema,
    };

    try {
      await axios.post(
        "https://webhook.site/db658713-f5fc-4ca6-8ab3-6a3e21c267e6",
        payload
      );
      alert("Segment saved successfully!");
      onClose();
    } catch (err) {
      console.error(err);
      alert("Error saving segment");
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          p: 4,
          bgcolor: "white",
          borderRadius: 2,
          boxShadow: 24,
          width: 400,
          mx: "auto",
          mt: 10,
        }}
      >
        <Typography variant="h6">Save Segment</Typography>

        <TextField
          fullWidth
          label="Segment Name"
          value={segmentName}
          onChange={(e) => setSegmentName(e.target.value)}
          sx={{ mt: 2 }}
        />

        <FormControl fullWidth sx={{ mt: 2 }}>
          <InputLabel>Add schema to segment</InputLabel>
          <Select
            value={selectedSchema}
            label="Add schema to segment"
            onChange={(e) => setSelectedSchema(e.target.value)}
          >
            {availableOptions.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button onClick={handleAddSchema} sx={{ mt: 1 }}>
          + Add new schema
        </Button>

        {addedSchemas.length > 0 && (
          <Box sx={{ bgcolor: "#E3F2FD", p: 2, mt: 2, borderRadius: 1 }}>
            {addedSchemas.map((value, idx) => (
              <FormControl key={idx} fullWidth sx={{ mb: 1 }}>
                <Select
                  value={value}
                  onChange={(e) => {
                    const newSchemas = [...addedSchemas];
                    newSchemas[idx] = e.target.value;
                    setAddedSchemas(newSchemas);
                  }}
                >
                  {schemaOptions
                    .filter(
                      (opt) =>
                        !addedSchemas.includes(opt.value) || opt.value === value
                    )
                    .map((opt) => (
                      <MenuItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
            ))}
          </Box>
        )}

        <Button
          variant="contained"
          fullWidth
          onClick={handleSubmit}
          sx={{ mt: 3 }}
        >
          Save the segment
        </Button>
      </Box>
    </Modal>
  );
};

export default SaveSegmentModal;
