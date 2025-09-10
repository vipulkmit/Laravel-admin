@extends('layouts.admin')
@section('content')
<h3>New Patient</h3>
<form method="POST" action="{{ route('admin.patients.store') }}">@csrf
  <div class="mb-3"><label>Name</label><input name="name" class="form-control" required></div>
  <div class="mb-3"><label>Age</label><input name="age" class="form-control"></div>
  <div class="mb-3"><label>Gender</label><input name="gender" class="form-control"></div>
  <div class="mb-3"><label>Email</label><input name="email" class="form-control"></div>
  <div class="mb-3"><label>Phone</label><input name="phone" class="form-control"></div>
  <button class="btn btn-primary">Save</button>
</form>
@endsection
