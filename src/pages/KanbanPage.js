import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useApp } from '../context/AppContext';
import { GripVertical } from 'lucide-react';

const COLUMNS = [
  { id: 'Pending', label: 'Pending', color: 'yellow', dot: 'bg-yellow-400' },
  { id: 'Confirmed', label: 'Confirmed', color: 'green', dot: 'bg-emerald-400' },
  { id: 'Cancelled', label: 'Cancelled', color: 'red', dot: 'bg-red-400' },
  { id: 'Refunded', label: 'Refunded', color: 'blue', dot: 'bg-blue-400' },
];

const COL_STYLES = {
  Pending: 'bg-yellow-50 dark:bg-yellow-900/10 border-yellow-200 dark:border-yellow-800',
  Confirmed: 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800',
  Cancelled: 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800',
  Refunded: 'bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800',
};

const HDR_STYLES = {
  Pending: 'text-yellow-700 dark:text-yellow-400',
  Confirmed: 'text-emerald-700 dark:text-emerald-400',
  Cancelled: 'text-red-700 dark:text-red-400',
  Refunded: 'text-blue-700 dark:text-blue-400',
};

export default function KanbanPage() {
  const { state, dispatch } = useApp();

  // Group tickets by status
  const columns = COLUMNS.map(col => ({
    ...col,
    tickets: state.tickets.filter(t => t.status === col.id),
  }));

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    dispatch({
      type: 'MOVE_TICKET',
      payload: { id: draggableId, status: destination.droppableId },
    });
  };

  return (
    <div>
      <div className="mb-4">
        <p className="text-sm text-slate-500 dark:text-slate-400">Drag and drop tickets between columns to update their status</p>
      </div>
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {columns.map(col => (
            <div key={col.id}>
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-2 h-2 rounded-full ${col.dot}`} />
                <h3 className={`text-sm font-semibold ${HDR_STYLES[col.id]}`}>{col.label}</h3>
                <span className="ml-auto text-xs bg-white dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-600 font-medium">
                  {col.tickets.length}
                </span>
              </div>

              <Droppable droppableId={col.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`min-h-32 rounded-xl border p-2 space-y-2 transition-colors ${COL_STYLES[col.id]} ${snapshot.isDraggingOver ? 'ring-2 ring-indigo-400 ring-opacity-50' : ''}`}
                  >
                    {col.tickets.map((ticket, index) => (
                      <Draggable key={ticket.id} draggableId={ticket.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            className={`bg-white dark:bg-slate-800 rounded-xl p-3 shadow-sm border border-slate-100 dark:border-slate-700 ${snapshot.isDragging ? 'shadow-lg rotate-1 ring-2 ring-indigo-400' : ''} transition-shadow`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1 min-w-0">
                                <p className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-medium">{ticket.id}</p>
                                <p className="font-medium text-slate-800 dark:text-white text-sm mt-0.5 truncate">{ticket.movie}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">{ticket.user}</p>
                                <div className="flex items-center gap-2 mt-2">
                                  <span className="text-xs text-slate-400">{ticket.date}</span>
                                  <span className="text-xs font-medium text-slate-700 dark:text-slate-200">₹{ticket.amount.toLocaleString()}</span>
                                </div>
                                <div className="flex items-center gap-1 mt-1">
                                  <span className="text-xs text-slate-400">🎟</span>
                                  <span className="text-xs text-slate-500 dark:text-slate-400">{ticket.seats} seats · {ticket.show}</span>
                                </div>
                              </div>
                              <div {...provided.dragHandleProps} className="text-slate-300 dark:text-slate-600 hover:text-slate-500 cursor-grab active:cursor-grabbing pt-0.5">
                                <GripVertical size={14} />
                              </div>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}

                    {col.tickets.length === 0 && !snapshot.isDraggingOver && (
                      <div className="text-center py-6 text-xs text-slate-400">
                        Drop tickets here
                      </div>
                    )}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
