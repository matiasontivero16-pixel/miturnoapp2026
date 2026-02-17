import React from 'react';
import '../modernClientesCitas.css';
import { useEffect, useState } from 'react';
import { getCitas } from '../services/citasService';
import { addCita } from '../services/addCitaService';
import { updateCita } from '../services/updateCitaService';
import { deleteCita } from '../services/deleteCitaService';
import { getClientes } from '../services/clientesService';
import { getEstilistas, getServicios } from '../services/auxDataService';
import CitaForm from '../components/CitaForm';
import CitaEditForm from '../components/CitaEditForm';

import Modal from '../components/Modal';
import ConfirmDeleteCita from '../components/ConfirmDeleteCita';
import PagoForm from '../components/PagoForm';
import { registrarPago } from '../services/pagosService';
import ResenaForm from '../components/ResenaForm';
import { addResena } from '../services/resenasService';



function CitasPage() {
  const [citas, setCitas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [estilistas, setEstilistas] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editCita, setEditCita] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [deleteCitaId, setDeleteCitaId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [pagoCita, setPagoCita] = useState(null);
  const [showPagoModal, setShowPagoModal] = useState(false);
  const [pagoMsg, setPagoMsg] = useState(null);
  const [resenaCita, setResenaCita] = useState(null);
  const [showResenaModal, setShowResenaModal] = useState(false);
  const [resenaMsg, setResenaMsg] = useState(null);
  // Registrar reseña
  const handleResenaClick = (cita) => {
    setResenaCita(cita);
    setShowResenaModal(true);
    setResenaMsg(null);
  };

  const handleResena = async (resenaData) => {
    setLoading(true);
    setResenaMsg(null);
    try {
      const token = localStorage.getItem('token');
      await addResena(resenaData, token);
      setResenaMsg('¡Reseña enviada!');
      setShowResenaModal(false);
      setResenaCita(null);
      await fetchAll();
    } catch (err) {
      setResenaMsg('Error al enviar reseña');
    } finally {
      setLoading(false);
    }
  };


  const fetchAll = async () => {
    try {
      const token = localStorage.getItem('token');
      const [citasData, clientesData, estilistasData, serviciosData] = await Promise.all([
        getCitas(token),
        getClientes(token),
        getEstilistas(token),
        getServicios(token)
      ]);
      setCitas(citasData);
      setClientes(clientesData);
      setEstilistas(estilistasData);
      setServicios(serviciosData);
    } catch (err) {
      setError('No se pudieron cargar los datos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleAddCita = async (cita) => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await addCita(cita, token);
      await fetchAll();
    } catch (err) {
      setError('No se pudo agendar la cita');
    } finally {
      setLoading(false);
    }
  };


  // Editar cita
  const handleEditClick = (cita) => {
    setEditCita(cita);
    setShowEditModal(true);
  };

  const handleEditSave = async (form) => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await updateCita(editCita.id, form, token);
      setShowEditModal(false);
      setEditCita(null);
      await fetchAll();
    } catch (err) {
      setError('No se pudo editar la cita');
    } finally {
      setLoading(false);
    }
  };

  // Eliminar cita
  const handleDeleteClick = (citaId) => {
    setDeleteCitaId(citaId);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await deleteCita(deleteCitaId, token);
      setShowDeleteModal(false);
      setDeleteCitaId(null);
      await fetchAll();
    } catch (err) {
      setError('No se pudo eliminar la cita');
    } finally {
      setLoading(false);
    }
  };


  // Registrar pago
  const handlePagarClick = (cita) => {
    setPagoCita(cita);
    setShowPagoModal(true);
    setPagoMsg(null);
  };

  const handlePagar = async (pagoData) => {
    setLoading(true);
    setPagoMsg(null);
    try {
      const token = localStorage.getItem('token');
      const res = await registrarPago(pagoData, token);
      setPagoMsg(res.cupon ? `¡Pago realizado! Cupón aplicado: ${res.cupon.codigo} (${res.cupon.descuento}%)` : '¡Pago realizado!');
      setShowPagoModal(false);
      setPagoCita(null);
      await fetchAll();
    } catch (err) {
      setPagoMsg('Error al registrar el pago');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-image-clientes-citas" />
      <div className="bg-overlay-clientes-citas" />
      <div className="centered-container-clientes-citas">
        <div style={{ width: '100%' }}>
          <h1 className="titulo-clientes-citas">Citas</h1>
          {error && <p style={{ color: 'red', marginTop: 8 }}>{error}</p>}
          <div className="form-clientes-citas" style={{ marginBottom: 24 }}>
            <CitaForm onAdd={handleAddCita} clientes={clientes} estilistas={estilistas} servicios={servicios} />
          </div>
          {loading && <p style={{ color: '#fff' }}>Cargando...</p>}
          {pagoMsg && <p style={{ color: 'lightgreen' }}>{pagoMsg}</p>}
          {resenaMsg && <p style={{ color: 'lightgreen' }}>{resenaMsg}</p>}
          {!loading && !error && (
            <table className="tabla-clientes-citas">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Estilista</th>
                  <th>Servicio</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {citas.length === 0 ? (
                  <tr><td colSpan="6">No hay citas</td></tr>
                ) : (
                  citas.map(cita => (
                    <tr key={cita.id}>
                      <td>{cita.cliente_nombre || '-'}</td>
                      <td>{cita.estilista_nombre || '-'}</td>
                      <td>{cita.servicio_nombre || '-'}</td>
                      <td>{cita.fecha || '-'}</td>
                      <td>{cita.estado || '-'}</td>
                      <td>
                        <button className="editar" onClick={() => handleEditClick(cita)} style={{ marginRight: 6 }}>Editar</button>
                        <button className="eliminar" onClick={() => handleDeleteClick(cita.id)} style={{ color: '#e53935', marginRight: 6 }}>Eliminar</button>
                        <button className="btn-pagar" onClick={() => handlePagarClick(cita)} style={{ marginRight: 6 }}>Pagar</button>
                        <button className="btn-resena" onClick={() => handleResenaClick(cita)}>Reseña</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
      {/* Modal de edición */}
      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)}>
        {editCita && (
          <CitaEditForm
            cita={editCita}
            clientes={clientes}
            estilistas={estilistas}
            servicios={servicios}
            onSave={handleEditSave}
            onCancel={() => setShowEditModal(false)}
          />
        )}
      </Modal>
      {/* Modal de confirmación de eliminación */}
      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        {deleteCitaId && (
          <ConfirmDeleteCita
            cliente={citas.find(c => c.id === deleteCitaId)?.cliente_nombre || ''}
            fecha={citas.find(c => c.id === deleteCitaId)?.fecha || ''}
            onConfirm={handleDeleteConfirm}
            onCancel={() => setShowDeleteModal(false)}
          />
        )}
      </Modal>
      {/* Modal de pago */}
      <Modal isOpen={showPagoModal} onClose={() => setShowPagoModal(false)}>
        {pagoCita && (
          <PagoForm
            citaId={pagoCita.id}
            monto={pagoCita.precio || 0}
            onPagar={handlePagar}
          />
        )}
      </Modal>
      {/* Modal de reseña */}
      <Modal isOpen={showResenaModal} onClose={() => setShowResenaModal(false)}>
        {resenaCita && (
          <ResenaForm
            citaId={resenaCita.id}
            onSubmit={handleResena}
          />
        )}
      </Modal>
    </>
  );
}

export default CitasPage;
