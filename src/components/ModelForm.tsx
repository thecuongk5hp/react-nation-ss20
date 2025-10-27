export default function ModelForm({
  formValues,
  setFormValues,
  onSave,
  onCancel,
}: any) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Nếu là toạ độ
    if (name.startsWith("coords.")) {
      const index = parseInt(name.split(".")[1]);
      const newCoords = [...formValues.coords];
      newCoords[index] = parseFloat(value);
      setFormValues({ ...formValues, coords: newCoords });
    }
    // Nếu là xoay
    else if (name.startsWith("rotation.")) {
      const key = name.split(".")[1];
      setFormValues({
        ...formValues,
        rotation: { ...formValues.rotation, [key]: parseFloat(value) },
      });
    }
    // Nếu là scale
    else if (name === "scale") {
      setFormValues({ ...formValues, scale: parseFloat(value) });
    }
  };

  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 20,
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        width: "400px",
        fontFamily: "sans-serif",
      }}
    >
      <h3 style={{ marginBottom: 12, textAlign: "center" }}>Chỉnh sửa model</h3>

      {/* Tọa độ */}
      <div style={{ marginBottom: 16 }}>
        <label
          style={{
            fontWeight: "bold",
            display: "block",
            marginBottom: 6,
          }}
        >
          Tọa độ:
        </label>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 6,
          }}
        >
          {/* Kinh độ (Longitude) */}
          <div style={{ flex: 1, textAlign: "center" }}>
            <label style={{ fontSize: 12, color: "#555" }}>Longitude</label>
            <input
              type="number"
              step="0.0001"
              value={formValues.coords[0]}
              name="coords.0"
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "6px 8px",
                borderRadius: 6,
                border: "1px solid #ccc",
                marginTop: 2,
              }}
            />
          </div>

          {/* Vĩ độ (Latitude) */}
          <div style={{ flex: 1, textAlign: "center" }}>
            <label style={{ fontSize: 12, color: "#555" }}>Latitude</label>
            <input
              type="number"
              step="0.0001"
              value={formValues.coords[1]}
              name="coords.1"
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "6px 8px",
                borderRadius: 6,
                border: "1px solid #ccc",
                marginTop: 2,
              }}
            />
          </div>
        </div>
      </div>

      {/* Xoay */}
      <div style={{ marginBottom: 16 }}>
        <label
          style={{
            fontWeight: "bold",
            display: "block",
            marginBottom: 6,
          }}
        >
          Xoay (rotation):
        </label>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 6,
          }}
        >
          {/* X */}
          <div style={{ flex: 1, textAlign: "center" }}>
            <label style={{ fontSize: 12, color: "#555" }}>X</label>
            <input
              type="number"
              value={formValues.rotation.x}
              name="rotation.x"
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "6px 8px",
                borderRadius: 6,
                border: "1px solid #ccc",
                marginTop: 2,
              }}
            />
          </div>

          {/* Y */}
          <div style={{ flex: 1, textAlign: "center" }}>
            <label style={{ fontSize: 12, color: "#555" }}>Y</label>
            <input
              type="number"
              value={formValues.rotation.y}
              name="rotation.y"
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "6px 8px",
                borderRadius: 6,
                border: "1px solid #ccc",
                marginTop: 2,
              }}
            />
          </div>

          {/* Z */}
          <div style={{ flex: 1, textAlign: "center" }}>
            <label style={{ fontSize: 12, color: "#555" }}>Z</label>
            <input
              type="number"
              value={formValues.rotation.z}
              name="rotation.z"
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "6px 8px",
                borderRadius: 6,
                border: "1px solid #ccc",
                marginTop: 2,
              }}
            />
          </div>
        </div>
      </div>

      {/* Scale */}
      <div style={{ marginBottom: 20 }}>
        <label
          style={{ fontWeight: "bold", display: "block", marginBottom: 6 }}
        >
          Scale:
        </label>
        <input
          type="number"
          step="0.1"
          value={formValues.scale}
          name="scale"
          onChange={handleChange}
          style={{
            width: "100%",
            padding: "6px 8px",
            borderRadius: 6,
            border: "1px solid #ccc",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <button
          onClick={onSave}
          style={{
            flex: 1,
            background: "#4CAF50",
            color: "white",
            border: "none",
            padding: "8px",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Lưu
        </button>
        <button
          style={{
            flex: 1,
            background: "#f44336",
            color: "white",
            border: "none",
            padding: "8px",
            borderRadius: 6,
            cursor: "pointer",
          }}
          onClick={onCancel}
        >
          Hủy
        </button>
      </div>
    </div>
  );
}
