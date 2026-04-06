import { useEffect, useMemo, useState } from "react"
import Table from "../components/Table"
import Filter from "../components/Filter"
import useFetch from "../hooks/UseFetch"
import axios from 'axios'
import OpenCanvas from "../components/OpenCanvas"

const Users = () => {
  const INITIAL_FORM_VALUES = {
    name: '',
    email: '',
    role: 'Viewer',
    status: 'Active',
    address: ''
  }

  const [searchValue, setSearchValue] = useState('')
  const [role, setRole] = useState('')
  const [status, setStatus] = useState('')
  const [isTopCanvasOpen, setIsTopCanvasOpen] = useState(false)
  const [localUsers, setLocalUsers] = useState([])
  const [formValues, setFormValues] = useState(INITIAL_FORM_VALUES)
 

  const { datas, loading, error } = useFetch({ searchValue, role, status })

  const displayDatas = useMemo(() => {
    const normalizedSearch = searchValue.trim().toLowerCase()

    const filteredLocalUsers = localUsers.filter((user) => {
      const matchesSearch = !normalizedSearch || user.name.toLowerCase().includes(normalizedSearch)
      const matchesRole = !role || user.role === role
      const matchesStatus = !status || user.status === status
      return matchesSearch && matchesRole && matchesStatus
    })

    return datas.concat(filteredLocalUsers)
  }, [datas, localUsers, searchValue, role, status])

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsTopCanvasOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setFormValues((previousValues) => ({
      ...previousValues,
      [name]: value
    }))
  }

  const handleCloseCanvas = () => {
    setIsTopCanvasOpen(false)
  }

  const handleAddUserSubmit = async (event) => {
    event.preventDefault()

    const payload = {
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      role: formValues.role || 'Viewer',
      status: formValues.status || 'Active',
      address: formValues.address.trim()
    }

    try {
      const response = await axios.post('http://localhost:3000/data', payload)
      setLocalUsers((previousUsers) => previousUsers.concat(response.data))
      setFormValues(INITIAL_FORM_VALUES)
      setIsTopCanvasOpen(false)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <section className='h-fit rounded-2xl border border-slate-200 bg-linear-to-b from-white to-slate-50/40 p-4 text-slate-900 shadow-sm sm:p-6'>
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-800 sm:text-xl">Users</h2>
          <p className="text-sm text-slate-500">Manage team members, roles, and account status.</p>
        </div>
        <button
          type="button"
          onClick={() => setIsTopCanvasOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 cursor-pointer"
          aria-haspopup="dialog"
          aria-expanded={isTopCanvasOpen}
          aria-controls="hs-offcanvas-top"
        >
          Add User +
        </button>
        <OpenCanvas 
        handleCloseCanvas = {handleCloseCanvas}
        isTopCanvasOpen = {isTopCanvasOpen}
        handleAddUserSubmit = {handleAddUserSubmit}
        formValues = {formValues}
        handleInputChange = {handleInputChange}
        />

      </div>

      <div className="w-full rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">

          <label className="flex h-10 w-full items-center gap-3 rounded-lg border border-slate-300/90 bg-white px-3 text-slate-500 focus-within:border-slate-400 focus-within:ring-2 focus-within:ring-slate-200 sm:h-11 sm:px-4 lg:max-w-xl">
            <i className="bi bi-search shrink-0 text-sm"></i>

            <input
              name="search"
              type="text"
              placeholder="Search user..."
              autoComplete="off"
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full bg-transparent text-base text-slate-700 outline-none placeholder:text-slate-500"
            />


            <span className="hidden rounded border border-slate-300 px-1.5 py-0.5 text-xs text-slate-400 sm:inline">/</span>
          </label>

          <Filter
            role={role}
            status={status}
            onRoleChange={setRole}
            onStatusChange={setStatus}
          />
        </div>
      </div>
      {loading ? <p className="mt-5 text-sm text-slate-500">Loading users...</p> : null}
      {error ? <p className="mt-5 text-sm text-rose-500">Unable to load users.</p> : null}
      {!loading && !error ? <Table datas={displayDatas} onEditUser={() => setIsTopCanvasOpen(true)} /> : null}
    </section>
  )
}

export default Users
