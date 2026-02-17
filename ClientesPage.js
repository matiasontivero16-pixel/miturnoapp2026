
import React from 'react';


import '../modernClientesCitas.css';

import { useEffect, useState } from 'react';
import { getClientes } from '../services/clientesService';
import { addCliente } from '../services/addClienteService';
import { updateCliente } from '../services/updateClienteService';
import { deleteCliente } from '../services/deleteClienteService';
import ClienteForm from '../components/ClienteForm';

import ClienteEditForm from '../components/ClienteEditForm';
import Modal from '../components/Modal';
import ConfirmDelete from '../components/ConfirmDelete';
import { enviarRecordatorio } from '../services/whatsappService';




function ClientesPage() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editCliente, setEditCliente] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [deleteClienteId, setDeleteClienteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [clientesFiltrados, setClientesFiltrados] = useState([]);

  useEffect(() => {
    fetchClientes();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (!busqueda.trim()) {
      setClientesFiltrados(clientes);
    } else {
      setClientesFiltrados(
        clientes.filter(c =>
          c.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
          (c.telefono && c.telefono.includes(busqueda)) ||
          (c.email && c.email.toLowerCase().includes(busqueda.toLowerCase()))
        )
      );
    }
  }, [busqueda, clientes]);

  const fetchClientes = async () => {
    try {
      const token = localStorage.getItem('token');
      const data = await getClientes(token);
      setClientes(data);
    } catch (err) {
      setError('No se pudieron cargar los clientes');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCliente = async (cliente) => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await addCliente(cliente, token);
      await fetchClientes();
    } catch (err) {
      setError('No se pudo agregar el cliente');
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (cliente) => {
    setEditCliente(cliente);
    setShowEditModal(true);
  };

  const handleEditSave = async (form) => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await updateCliente(editCliente.id, form, token);
      setShowEditModal(false);
      setEditCliente(null);
      await fetchClientes();
    } catch (err) {
      setError('No se pudo editar el cliente');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (clienteId) => {
    setDeleteClienteId(clienteId);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      await deleteCliente(deleteClienteId, token);
      setShowDeleteModal(false);
      setDeleteClienteId(null);
      await fetchClientes();
    } catch (err) {
      setError('No se pudo eliminar el cliente');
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
          <h1 className="titulo-clientes-citas">Clientes</h1>
          {error && <p style={{ color: 'red', marginTop: 8 }}>{error}</p>}
          <div className="form-clientes-citas" style={{ marginBottom: 24 }}>
            <ClienteForm onAdd={handleAddCliente} />
          </div>
          <div style={{ margin: '0 0 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%' }}>
            <input
              type="text"
              placeholder="Buscar cliente por nombre, teléfono o email"
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
              style={{
                fontSize: '1.15rem',
                padding: '12px 16px',
                borderRadius: 10,
                border: '1.5px solid #b0bec5',
                minWidth: 180,
                boxSizing: 'border-box',
                background: '#fff',
                textAlign: 'center',
                fontWeight: '400'
              }}
            />
            <button
              onClick={() => setBusqueda(busqueda)}
              style={{ fontSize: '1.1rem', padding: '12px 24px', borderRadius: 10, background: '#3949ab', color: '#fff', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
            >Buscar</button>
            <button
              onClick={() => setBusqueda("")}
              style={{ fontSize: '1.1rem', padding: '12px 24px', borderRadius: 10, background: '#1a237e', color: '#fff', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
            >Limpiar</button>
          </div>
          {loading && <p style={{ color: '#fff' }}>Cargando...</p>}
          {!loading && !error && (
            <table className="tabla-clientes-citas">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Teléfono</th>
                  <th>Email</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {clientesFiltrados.length === 0 ? (
                  <tr><td colSpan="4">No hay clientes</td></tr>
                ) : (
                  clientesFiltrados.map(cliente => (
                    <tr key={cliente.id}>
                      <td>{cliente.nombre}</td>
                      <td>{cliente.telefono || '-'}</td>
                      <td>{cliente.email || '-'}</td>
                      <td>
                        <button className="editar" onClick={() => handleEditClick(cliente)} style={{ marginRight: 8 }}>Editar</button>
                        <button onClick={() => handleDeleteClick(cliente.id)} style={{ color: '#e53935' }}>Eliminar</button>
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
        {editCliente && (
          <ClienteEditForm
            cliente={editCliente}
            onSave={handleEditSave}
            onCancel={() => setShowEditModal(false)}
          />
        )}
      </Modal>
      {/* Modal de confirmación de eliminación */}
      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        {deleteClienteId && (
          <ConfirmDelete
            nombre={clientes.find(c => c.id === deleteClienteId)?.nombre || ''}
            onConfirm={handleDeleteConfirm}
            onCancel={() => setShowDeleteModal(false)}
          />
        )}
      </Modal>
    </>
  );
}

export default ClientesPage;
