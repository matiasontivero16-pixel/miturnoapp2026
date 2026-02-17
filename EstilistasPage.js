
import React, { useEffect, useState } from 'react';



import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Alert, Divider } from '@mui/material';
import '../modernClientesCitas.css';
import { getEstilistas, addEstilista } from '../services/estilistasService';
import { updateEstilista, deleteEstilista } from '../services/updateDeleteEstilistaService';
import EstilistaForm from '../components/EstilistaForm';
import EstilistaEditForm from '../components/EstilistaEditForm';
import Modal from '../components/Modal';
import ConfirmDeleteEstilista from '../components/ConfirmDeleteEstilista';


function EstilistasPage() {
  const [estilistas, setEstilistas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editEstilista, setEditEstilista] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [deleteEstilistaId, setDeleteEstilistaId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const fetchEstilistas = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const data = await getEstilistas(token);
      setEstilistas(data);
    } catch (err) {
      setError('No se pudieron cargar los estilistas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEstilistas();
  }, []);

  const handleAddEstilista = async (estilista) => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await addEstilista(estilista, token);
      await fetchEstilistas();
    } catch (err) {
      setError('No se pudo agregar el estilista');
    } finally {
      setLoading(false);
    }
  };

  // Editar estilista
  const handleEditClick = (estilista) => {
    setEditEstilista(estilista);
    setShowEditModal(true);
  };

  const handleEditSave = async (form) => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await updateEstilista(editEstilista.id, form, token);
      setShowEditModal(false);
      setEditEstilista(null);
      await fetchEstilistas();
    } catch (err) {
      setError('No se pudo editar el estilista');
    } finally {
      setLoading(false);
    }
  };

  // Eliminar estilista
  const handleDeleteClick = (estilistaId) => {
    setDeleteEstilistaId(estilistaId);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await deleteEstilista(deleteEstilistaId, token);
      setShowDeleteModal(false);
      setDeleteEstilistaId(null);
      await fetchEstilistas();
    } catch (err) {
      setError('No se pudo eliminar el estilista');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-image-clientes-citas" />
      <div className="bg-overlay-clientes-citas" />
      <div className="centered-container-clientes-citas">
        <h1 className="titulo-clientes-citas">Estilistas</h1>
        <Divider sx={{ mb: 2 }} />
        <div className="form-clientes-citas"><EstilistaForm onAdd={handleAddEstilista} /></div>
        {loading && <Typography style={{color:'#fff'}}>Cargando...</Typography>}
        {error && <Alert severity="error">{error}</Alert>}
        {!loading && !error && (
          <TableContainer component={Paper} sx={{ mt: 2, overflowX: 'auto' }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ minWidth: 120 }}>Nombre</TableCell>
                  <TableCell sx={{ minWidth: 160 }}>Especialidad</TableCell>
                  <TableCell sx={{ minWidth: 120 }}>Horario</TableCell>
                  <TableCell sx={{ minWidth: 120 }}>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {estilistas.length === 0 ? (
                  <TableRow><TableCell colSpan={4}>No hay estilistas</TableCell></TableRow>
                ) : (
                  estilistas.map(estilista => (
                    <TableRow key={estilista.id}>
                      <TableCell>{estilista.nombre}</TableCell>
                      <TableCell>{estilista.especialidad || '-'}</TableCell>
                      <TableCell>{estilista.horario || '-'}</TableCell>
                      <TableCell>
                        <Button variant="outlined" size="small" onClick={() => handleEditClick(estilista)} sx={{ mr: 1 }}>Editar</Button>
                        <Button variant="outlined" size="small" color="error" onClick={() => handleDeleteClick(estilista.id)}>Eliminar</Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
        {/* Modal de edición */}
        <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)}>
          {editEstilista && (
            <EstilistaEditForm
              estilista={editEstilista}
              onSave={handleEditSave}
              onCancel={() => setShowEditModal(false)}
            />
          )}
        </Modal>
        {/* Modal de confirmación de eliminación */}
        <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
          {deleteEstilistaId && (
            <ConfirmDeleteEstilista
              nombre={estilistas.find(e => e.id === deleteEstilistaId)?.nombre || ''}
              onConfirm={handleDeleteConfirm}
              onCancel={() => setShowDeleteModal(false)}
            />
          )}
        </Modal>
      </div>
    </>
  );
}

export default EstilistasPage;
