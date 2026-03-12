<template>
<div class="app-container">
  <header class="header">
    <h1>{{ t('app.title') }}</h1>
    <div class="language-switch">
      <el-button size="small" @click="changeLanguage('en')">{{ t('nav.en') }}</el-button>
      <el-button size="small" @click="changeLanguage('uz')">{{ t('nav.uz') }}</el-button>
    </div>
  </header>
  <main class="main-content">
    <div class="input-area">
      <el-input 
        v-model="newTaskName"
        style="width: 300px;margin-right: 10px;" 
        :placeholder="t('task.placeholder')"
        clearable
        />
        <el-button type="primary" @click="addTask">{{ t('task.add') }}</el-button>
    </div>
    <el-table :data="tasks" border stripe v-loading="loading" style="width:100%;margin-top: 20px">
  <el-table-column prop="name" :label="t('task.name')" min-width="200"/>
  <el-table-column :label="t('task.status')" width="120">
        <template #default="scope">
          <el-tag :type="scope.row.isCompleted ? 'success':'warning'">
            {{ scope.row.isCompleted ? t('task.completed') : t('task.pending') }}
          </el-tag>
        </template>
      </el-table-column>
  <el-table-column :label="t('task.action')" width="200">
        <template #default="scope">
          <el-button
            size="small"
            :type="scope.row.isCompleted ? 'info': 'success'"
            @click="toggleTaskStatus(scope.row)"
          >
          {{ scope.row.isCompleted ? t('task.undo') : t('task.complete') }}
        </el-button>
        <el-button
          size="small"
          type="danger"
          @click="deleteTask(scope.row.id)"
        >
        {{ t('task.delete') }}
      </el-button>

        </template>
      </el-table-column>
    </el-table>
  </main>
</div>
</template>


<script setup>
import {ref, onMounted} from 'vue'
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { setSavedLocale } from './i18n'

const API_BASE = '/api'

const { t, locale } = useI18n()
const newTaskName = ref('')

const loading = ref(false)

const tasks = ref([])

const fetchTasks = async () => {
  loading.value = true
  try {
    const res = await fetch(`${API_BASE}/tasks`)
    const json = await res.json()
    if (json.success) {
      tasks.value = json.data
    } else {
      ElMessage.error(json.message || 'Failed to fetch tasks')
    }
  } catch (error) {
    ElMessage.error(t('message.fetchError'))
  } finally {
    loading.value = false
  }
}


onMounted(()=>{
  fetchTasks()
})

// the method of add task
const addTask = async () => {
  if (newTaskName.value.trim() === ''){
    ElMessage.warning(t('message.emptyWarning'))
    return
  }
//   const newTask = {
//     id: Date.now(),
//     name: newTaskName.value.trim(),
//     isCompleted: false
//   }
//   tasks.value.unshift(newTask)
//   newTaskName.value = ''
//   console.log(tasks.value)
// }

//new method
  try{
    const res = await fetch(`${API_BASE}/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name: newTaskName.value.trim() })
    })
    const json = await res.json()
    if (json.success) {
      // add the new task to the top of the list
      tasks.value.unshift(json.data)
      newTaskName.value = ''
      ElMessage.success(json.message || 'Task added successfully')
    } else {
      ElMessage.error(json.message || 'Failed to add task')
    }
  } catch (error) {
    ElMessage.error(t('message.addError'))
  }
}
// the method of toggle task status
const toggleTaskStatus = (task) => {
  task.isCompleted = !task.isCompleted
}

// the method of delete task
const deleteTask = (id) => {
  tasks.value = tasks.value.filter(task=> task.id !== id)
}

// change language at runtime: update saved locale and vue-i18n locale
const changeLanguage = (lang) => {
  setSavedLocale(lang)
  // change i18n locale so translations update immediately
  locale.value = lang
}
</script>
<style scoped>
.app-container{
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid #ebeef5;
  padding-bottom: 15px;
  margin-bottom: 20px;
}
</style>