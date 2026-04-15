# Godrej Egg Forecasting Modernization Plan (v0.2)

## 1. Objective
Evolve experimental system to support:
- Unit & House-level forecasting
- CSV + SQLite hybrid storage
- Async forecasting tasks
- Stable API contracts

## 2. Implementation Milestones

### 🧩 Milestone 1: Data Model Foundation (5-6 days)
```markdown
| Task | Description | Est. (days) |
|------|-------------|------------|
| 1.1  | Design DB schema (Unit, House, Placement tables) | 1 |
| 1.2  | Create CSV migration script | 1 |
| 1.3  | Build CRUD API endpoints | 1 |
| 1.4  | Add placement validation logic | 1 |
| 1.5  | Frontend unit/house listing | 2 |
```

### 💾 Milestone 2: Hybrid Storage (4-5 days)
```markdown
| Task | Description | Est. (days) |
|------|-------------|------------|
| 2.1  | SQLModel integration | 1 |
| 2.2  | CSV import/export endpoints | 1 |
| 2.3  | Forecast caching system | 1 |
| 2.4  | CLI sync command | 1 |
| 2.5  | Manual testing | 1 |
```

### ⚙️ Milestone 3: Async Forecasting (6-7 days)
```markdown
| Task | Description | Est. (days) |
|------|-------------|------------|
| 3.1  | Engine modularization | 1 |
| 3.2  | RQ job queue setup | 1 |
| 3.3  | Job status API | 1 |
| 3.4  | Performance profiling | 1 |
| 3.5  | Frontend progress UI | 2 |
| 3.6  | Validation runs | 1 |
```

## 3. Updated Roadmap
```mermaid
gantt
    title Modernization Timeline
    dateFormat  YYYY-MM-DD
    section Data Model
    DB Schema        :milestone1, 2025-10-21, 5d
    section Storage
    Hybrid System    :milestone2, after milestone1, 5d
    section Engine
    Async Processing :milestone3, after milestone2, 7d
    section Validation
    Accuracy Checks  :2025-11-15, 3d
```

## 4. Success Metrics
- Maintain ±5% forecast accuracy
- Reduce CSV re-uploads by 50%
- Achieve <2min async job completion
- 90% planner UI satisfaction

## 5. Estimated Effort
**Total**: ~27 days (5-6 weeks for 1-2 developers)
| 2.4  | CLI sync command | 1 |
| 2.5  | Manual testing | 1 |
```

### ⚙️ Milestone 3: Async Forecasting (6-7 days)
```markdown
| Task | Description | Est. (days) |
|------|-------------|------------|
| 3.1  | Engine modularization | 1 |
| 3.2  | RQ job queue setup | 1 |
| 3.3  | Job status API | 1 |
| 3.4  | Performance profiling | 1 |
| 3.5  | Frontend progress UI | 2 |
| 3.6  | Validation runs | 1 |
```

## 3. Updated Roadmap
```mermaid
gantt
    title Modernization Timeline
    dateFormat  YYYY-MM-DD
    section Data Model
    DB Schema        :milestone1, 2025-10-21, 5d
    section Storage
    Hybrid System    :milestone2, after milestone1, 5d
    section Engine
    Async Processing :milestone3, after milestone2, 7d
    section Validation
    Accuracy Checks  :2025-11-15, 3d
```

## 4. Success Metrics
- Maintain ±5% forecast accuracy
- Reduce CSV re-uploads by 50%
- Achieve <2min async job completion
- 90% planner UI satisfaction

## 5. Estimated Effort
**Total**: ~27 days (5-6 weeks for 1-2 developers)
