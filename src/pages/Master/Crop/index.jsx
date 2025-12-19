import { useState } from "react";
import CropList from "./CropList";
import CropForm from "./CropForm";

export default function Crop() {
    const [mode, setMode] = useState("list");
    const [editingGroup, setEditingGroup] = useState(null);

    const handleAdd = () => {
        setEditingGroup(null);
        setMode("add");
    };

    const handleEdit = (group) => {
        setEditingGroup(group);
        setMode("edit");
    };

    const handleBack = () => {
        setEditingGroup(null);
        setMode("list");
    };
    return (<>
        {mode === "list" && (
            <CropList onAdd={handleAdd} onEdit={handleEdit} />
        )}

        {(mode === "add" || mode === "edit") && (
            <CropForm
                mode={mode}
                cropData={editingGroup}
                onBack={handleBack}
            />
        )}
    </>
    );

}

