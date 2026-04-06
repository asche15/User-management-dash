import { useState } from "react"
import axios from 'axios'


const Table = ({ datas, onEditUser }) => {

  const [page, setPage] = useState(1)
  const itemsPerPage = 10
  const sortedDatas = [...datas].sort((a, b) => a.name.localeCompare(b.name))
  const totalPages = Math.ceil(datas.length / itemsPerPage)
  const startIndex = (page - 1) * itemsPerPage + 1
  const endIndex = Math.min(page * itemsPerPage, datas.length)
  const [openMenuId, setOpenMenuId] = useState(null)
  const setPageHandler = (selectedPage) => {
    if (selectedPage >= 1 && selectedPage <= totalPages) {
      setPage(selectedPage)
    }

  }




  const handleDelete = async (id, name) => {
    const isConfirmed = window.confirm(`Are you sure you want to delete ${name}?`)
    if (!isConfirmed) {
      return
    }

    try {
      const response = await axios.delete(`http://localhost:3000/data/${id}`)
      setOpenMenuId(null)
      return response
    } catch (error) {
      console.log(error)
    }
  }

  const paginatedData = sortedDatas.slice((page - 1) * itemsPerPage, page * itemsPerPage)

  const getStatusClasses = (status) => {
    if (status === "Active") {
      return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
    }
    if (status === "Inactive") {
      return "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
    }
    return "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
  }

  const getRoleClasses = (role) => {
    if (role === "Admin") {
      return "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
    }
    if (role === "Editor") {
      return "bg-violet-50 text-violet-700 ring-1 ring-violet-200"
    }
    return "bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200"
  }

  return (
    <article>
      <div className="mt-5 min-w-full overflow-visible rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto overflow-y-visible [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-slate-100 [&::-webkit-scrollbar-thumb]:bg-slate-300">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">Name</th>
                <th scope="col" className="px-6 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">Email</th>
                <th scope="col" className="px-6 py-3 text-start text-xs font-semibold uppercase tracking-wide text-slate-500">Address</th>
                <th scope="col" className="px-6 py-3 text-end text-xs font-semibold uppercase tracking-wide text-slate-500">Role</th>
                <th scope="col" className="px-6 py-3 text-end text-xs font-semibold uppercase tracking-wide text-slate-500">Status</th>
                <th scope="col" className="px-6 py-3 text-end text-xs font-semibold uppercase tracking-wide text-slate-500">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedData.map((data) => (
                <tr key={data.id} className="transition-colors hover:bg-slate-50">
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-slate-800">{data.name}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">{data.email}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">{data.address}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-end text-sm">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getRoleClasses(data.role)}`}>
                      {data.role}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-end text-sm">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusClasses(data.status)}`}>
                      {data.status}
                    </span>
                  </td>
                  <td className="relative whitespace-nowrap px-6 py-4 text-end text-sm">
                    <button
                      type="button"
                      onClick={() => setOpenMenuId((prevId) => (prevId === data.id ? null : data.id))}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                    >
                      <i className="bi bi-three-dots-vertical"></i>
                    </button>
                    {openMenuId === data.id ? (
                      <div className="absolute right-0 top-10 z-10 flex w-32 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                        <button onClick={() => handleDelete(data.id, data.name)} type="button" className="w-full border-b border-slate-100 px-3 py-2 text-left text-sm font-medium text-rose-600 transition-colors cursor-pointer hover:bg-rose-50">
                          Delete
                        </button>
                        <button onClick={() => onEditUser?.(data)} type="button" className="w-full px-3 py-2 text-left text-sm font-medium text-emerald-700 transition-colors cursor-pointer hover:bg-emerald-50">
                          Edit
                        </button>
                      </div>
                    ) : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {datas.length > 0 && <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-sm text-slate-500">
              Showing <span className="font-semibold text-slate-700">{startIndex}</span> to <span className="font-semibold text-slate-700">{endIndex}</span> of <span className="font-semibold text-slate-700">{datas.length}</span> datas
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPageHandler(page - 1)}
                disabled={page === 1}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                ◀️
              </button>
              {
                Array.from({ length: totalPages }, (_, i) => {
                  const pageNumber = i + 1
                  return (
                    <button
                      key={pageNumber}
                      type="button"
                      onClick={() => setPageHandler(pageNumber)}
                      className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${page === pageNumber ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`}
                    >
                      {pageNumber}
                    </button>
                  )
                })
              }
              <button
                type="button"
                onClick={() => setPageHandler(page + 1)}
                disabled={page === totalPages}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                ▶️
              </button>
            </div>
          </div>}
        </div>
      </div>

    </article>

  )
}

export default Table
