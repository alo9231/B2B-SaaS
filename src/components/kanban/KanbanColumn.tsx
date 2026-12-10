'use client';

import { ReactNode } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Task } from '@/types/task';

// ✅ 컬럼 박스 전체를 드롭 영역으로 등록
// SortableContext는 "정렬 그룹"일 뿐 드롭 영역이 아니라서,
// 카드가 하나도 없는 컬럼에는 놓을 곳이 없었음 → useDroppable로 컬럼 자체를 등록
export function KanbanColumn({
    id,
    itemIds,
    children,
}: {
    id: Task['status'];
    itemIds: number[];
    children: ReactNode;
}) {
    const { setNodeRef, isOver } = useDroppable({ id });

    return (
        <div
            ref={setNodeRef}
            className={`rounded-3xl p-5 border border-dashed min-h-[500px] transition-colors ${
                isOver ? 'bg-indigo-50/60 border-indigo-300' : 'bg-gray-50/50 border-gray-200'
            }`}
        >
            <h3 className="text-lg font-black text-gray-400 mb-4 px-2 uppercase tracking-widest">{id}</h3>

            <SortableContext id={id} items={itemIds} strategy={verticalListSortingStrategy}>
                <div className="space-y-4 min-h-[100px]">{children}</div>
            </SortableContext>
        </div>
    );
}
