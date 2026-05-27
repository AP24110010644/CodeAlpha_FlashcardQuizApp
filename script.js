* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

body {
  background: #eef3ff;
  color: #1f2937;
  padding: 25px;
}

.container {
  max-width: 850px;
  margin: auto;
}

header {
  text-align: center;
  margin-bottom: 25px;
}

header p {
  color: #2563eb;
  font-weight: bold;
}

header h1 {
  margin-top: 8px;
}

.card-section,
.form-section,
.list-section {
  background: white;
  padding: 25px;
  border-radius: 18px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  margin-bottom: 25px;
}

.flashcard {
  border: 2px dashed #2563eb;
  border-radius: 16px;
  padding: 35px;
  text-align: center;
  min-height: 190px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.flashcard h2 {
  color: #111827;
  margin-bottom: 18px;
}

.flashcard p {
  color: #059669;
  font-size: 20px;
  font-weight: bold;
}

.hidden {
  display: none;
}

.actions {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 20px;
}

button {
  border: none;
  background: #2563eb;
  color: white;
  padding: 11px 18px;
  border-radius: 10px;
  cursor: pointer;
}

button:hover {
  background: #1e40af;
}

input {
  width: 100%;
  padding: 13px;
  margin: 10px 0;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
}

#counter {
  text-align: center;
  margin-top: 12px;
  color: #64748b;
}

.list-item {
  background: #f8fafc;
  padding: 15px;
  border-radius: 12px;
  margin-top: 12px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: center;
}

.list-buttons button {
  margin-left: 5px;
  padding: 8px 12px;
}

.delete-btn {
  background: #dc2626;
}

.delete-btn:hover {
  background: #991b1b;
}
