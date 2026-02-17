
import React, { useEffect, useState } from 'react';



import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Alert, Divider } from '@mui/material';
import '../modernClientesCitas.css';
import { getServicios, addServicio } from '../services/serviciosService';
import { updateServicio, deleteServicio } from '../services/updateDeleteServicioService';
import ServicioForm from '../components/ServicioForm';
import ServicioEditForm from '../components/ServicioEditForm';
import Modal from '../components/Modal';
import ConfirmDeleteServicio from '../components/ConfirmDeleteServicio';


function ServiciosPage() {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editServicio, setEditServicio] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [deleteServicioId, setDeleteServicioId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const fetchServicios = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      const data = await getServicios(token);
      setServicios(data);
    } catch (err) {
      setError('No se pudieron cargar los servicios');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServicios();
  }, []);

  const handleAddServicio = async (servicio) => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await addServicio(servicio, token);
      await fetchServicios();
    } catch (err) {
      setError('No se pudo agregar el servicio');
    } finally {
      setLoading(false);
    }
  };

  // Editar servicio
  const handleEditClick = (servicio) => {
    setEditServicio(servicio);
    setShowEditModal(true);
  };

  const handleEditSave = async (form) => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await updateServicio(editServicio.id, form, token);
      setShowEditModal(false);
      setEditServicio(null);
      await fetchServicios();
    } catch (err) {
      setError('No se pudo editar el servicio');
    } finally {
      setLoading(false);
    }
  };

  // Eliminar servicio
  const handleDeleteClick = (servicioId) => {
    setDeleteServicioId(servicioId);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await deleteServicio(deleteServicioId, token);
      setShowDeleteModal(false);
      setDeleteServicioId(null);
      await fetchServicios();
    } catch (err) {
      setError('No se pudo eliminar el servicio');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-image-clientes-citas" />
      <div className="bg-overlay-clientes-citas" />
      <div className="centered-container-clientes-citas">
        <h1 className="titulo-clientes-citas">Servicios</h1>
        <Divider sx={{ mb: 2 }} />
        <div className="form-clientes-citas"><ServicioForm onAdd={handleAddServicio} /></div>
        {loading && <Typography style={{color:'#fff'}}>Cargando...</Typography>}
        {error && <Alert severity="error">{error}</Alert>}
        {!loading && !error && (
          <TableContainer component={Paper} sx={{ mt: 2, overflowX: 'auto' }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ minWidth: 120 }}>Nombre</TableCell>
                  <TableCell sx={{ minWidth: 160 }}>Descripción</TableCell>
                  <TableCell sx={{ minWidth: 80 }}>Precio</TableCell>
                  <TableCell sx={{ minWidth: 80 }}>Duración</TableCell>
                  <TableCell sx={{ minWidth: 120 }}>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {servicios.length === 0 ? (
                  <TableRow><TableCell colSpan={5}>No hay servicios</TableCell></TableRow>
                ) : (
                  servicios.map(servicio => (
                    <TableRow key={servicio.id}>
                      <TableCell>{servicio.nombre}</TableCell>
                      <TableCell>{servicio.descripcion || '-'}</TableCell>
                      <TableCell>{servicio.precio || '-'}</TableCell>
                      <TableCell>{servicio.duracion || '-'}</TableCell>
                      <TableCell>
                        <Button variant="outlined" size="small" onClick={() => handleEditClick(servicio)} sx={{ mr: 1 }}>Editar</Button>
                        <Button variant="outlined" size="small" color="error" onClick={() => handleDeleteClick(servicio.id)}>Eliminar</Button>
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
          {editServicio && (
            <ServicioEditForm
              servicio={editServicio}
              onSave={handleEditSave}
              onCancel={() => setShowEditModal(false)}
            />
          )}
        </Modal>
        {/* Modal de confirmación de eliminación */}
        <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
          {deleteServicioId && (
            <ConfirmDeleteServicio
              nombre={servicios.find(s => s.id === deleteServicioId)?.nombre || ''}
              onConfirm={handleDeleteConfirm}
              onCancel={() => setShowDeleteModal(false)}
            />
          )}
        </Modal>
      </div>
    </>
  );
}

export default ServiciosPage;
