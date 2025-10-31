import { Button, Container } from "@mui/material";
import { useState } from "react";
import SaveSegmentModal from "./components/SaveSegmentModal";

const App = () => {
  const [open, setOpen] = useState(false);

  return (
    <Container sx={{ mt: 8 }}>
      <Button variant="contained" onClick={() => setOpen(true)}>
        Save Segment
      </Button>

      <SaveSegmentModal open={open} onClose={() => setOpen(false)} />
    </Container>
  );
};

export default App;
